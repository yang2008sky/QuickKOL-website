import { validateContact } from './contact-contract.js';

export function createContactHandler(deliver, { origins = ['https://www.quickkol.com', 'https://quickkol.com'], local = false, validate = validateContact } = {}) {
  const attempts = new Map();
  const requests = new Map();
  return async (req, res) => {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    const send = (status, data) => { res.statusCode = status; res.end(JSON.stringify(data)); };
    try {
      if (req.method !== 'POST') return send(405, { error: 'Method not allowed' });
      const origin = req.headers.origin;
      if (!origins.includes(origin) && !(local && /^http:\/\/(?:localhost|127\.0\.0\.1):\d+$/.test(origin || ''))) return send(403, { error: '请求来源无效。' });
      if (!req.headers['content-type']?.startsWith('application/json')) return send(415, { error: '请使用联系表单提交。' });
      const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'local';
      const now = Date.now();
      for (const [key, entry] of attempts) if (entry.until <= now) attempts.delete(key);
      for (const [key, entry] of requests) if (entry.until <= now) requests.delete(key);
      const count = attempts.get(ip) || { count: 0, until: now + 600000 };
      if (!attempts.has(ip) && attempts.size >= 10000) return send(429, { error: '服务繁忙，请稍后重试。' });
      count.count += 1; attempts.set(ip, count);
      if (count.count > 10 || attempts.size > 10000) return send(429, { error: '提交过于频繁，请稍后重试。' });
      let body = req.body;
      if (body === undefined) {
        let raw = '';
        for await (const chunk of req) { raw += chunk; if (Buffer.byteLength(raw) > 16000) return send(413, { error: '消息内容过长。' }); }
        body = JSON.parse(raw);
      } else if (typeof body === 'string') {
        if (Buffer.byteLength(body) > 16000) return send(413, { error: '消息内容过长。' });
        body = JSON.parse(body);
      }
      if (Buffer.byteLength(JSON.stringify(body)) > 16000) return send(413, { error: '消息内容过长。' });
      if (body?.website) return send(202, { ok: true });
      const submission = validate(body);
      const fingerprint = JSON.stringify(submission);
      const previous = requests.get(submission.requestId);
      if (previous && previous.fingerprint !== fingerprint) return send(409, { error: '提交内容已更改，请重新提交。' });
      if (!previous) {
        if (requests.size >= 10000) return send(429, { error: '服务繁忙，请稍后重试。' });
        const promise = Promise.resolve().then(() => deliver(submission)).catch((error) => {
          if (['CONTACT_CONFIG', 'EAUTH', 'EENVELOPE', 'EDNS', 'ECONNECTION'].includes(error.code)) requests.delete(submission.requestId);
          throw error;
        });
        // Keep the same outcome after transport errors: do not blindly send twice.
        requests.set(submission.requestId, { fingerprint, promise, until: now + 86400000 });
      }
      await requests.get(submission.requestId).promise;
      return send(201, { ok: true, reference: submission.requestId });
    } catch (error) {
      if (error instanceof SyntaxError) return send(400, { error: '表单格式无效。' });
      if (error.status && error.status < 500) return send(error.status, { error: error.message });
      console.error('Contact submission failed:', error.code || error.name);
      return send(503, { error: '提交暂未完成，请稍后重试，或直接联系 support@quickkol.com。' });
    }
  };
}
