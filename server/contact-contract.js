import { createHmac, timingSafeEqual } from 'node:crypto';

export const contactTopics = {
  product: ['产品与套餐咨询', 'Product & plan questions'],
  support: ['账户与使用支持', 'Account & product support'],
  billing: ['订阅与积分账单', 'Subscriptions & credits'],
  other: ['其他问题', 'Something else'],
};
const emailPattern = /^[^\s<>@,;]+@[^\s<>@,;]+\.[^\s<>@,;]+$/;
const invalid = (message) => Object.assign(new Error(message), { status: 400 });

export function validateContact(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw invalid('请填写联系表单。');
  const field = (name, limit, required = false) => {
    const value = body[name] === undefined ? '' : body[name];
    if (typeof value !== 'string' || value.length > limit || /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(value)) throw invalid('表单内容无效或超出长度限制。');
    const text = value.trim();
    if (required && !text) throw invalid('请填写称呼、邮箱、问题类型和消息。');
    if (name !== 'message' && /[\r\n]/.test(text)) throw invalid('表单字段不能包含换行。');
    return text;
  };
  const name = field('name', 100, true);
  const email = field('email', 254, true).toLowerCase();
  const accountEmail = field('accountEmail', 254).toLowerCase();
  const company = field('company', 120);
  const topic = field('topic', 20, true);
  const message = field('message', 2000, true);
  const requestId = field('requestId', 36, true);
  if (!emailPattern.test(email) || (accountEmail && !emailPattern.test(accountEmail)) || !Object.hasOwn(contactTopics, topic)
      || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestId)) throw invalid('请检查邮箱地址、问题类型及提交标识。');
  const locale = ['zh', 'zh-CN'].includes(body.locale) ? 'zh-CN' : 'en';
  return { requestId, name, email, accountEmail, company, topic, message, locale };
}

export function contactMetadata(submission) {
  return { requestId: submission.requestId, name: submission.name, email: submission.email,
    accountEmail: submission.accountEmail || null, company: submission.company || null,
    topic: submission.topic, topicLabel: contactTopics[submission.topic][submission.locale === 'zh-CN' ? 0 : 1], recognition: 'website-api' };
}

export function createContactNotification(submission, secret) {
  if (!secret || secret.length < 32) throw new Error('Contact signing secret is not configured');
  const payload = JSON.stringify({ kind: 'quickkol-contact-v1', ...validateContact(submission), submittedAt: new Date().toISOString() });
  return { text: payload, headers: { 'X-QuickKOL-Contact-Signature': createHmac('sha256', secret).update(payload).digest('hex') } };
}

export function readContactNotification(text, signature, secret) {
  if (!secret || typeof signature !== 'string' || !/^[0-9a-f]{64}$/.test(signature) || text.length > 16000) return null;
  const payload = text.trim();
  const expected = createHmac('sha256', secret).update(payload).digest();
  if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) return null;
  try {
    const parsed = JSON.parse(payload);
    if (parsed.kind !== 'quickkol-contact-v1' || !Number.isFinite(Date.parse(parsed.submittedAt))) return null;
    return { ...validateContact(parsed), submittedAt: new Date(parsed.submittedAt).toISOString() };
  } catch { return null; }
}
