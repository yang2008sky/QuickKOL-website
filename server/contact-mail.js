import nodemailer from 'nodemailer';

export async function sendSupportMail(message) {
  const email = process.env.QUICKKOL_CONTACT_EMAIL;
  const password = process.env.QUICKKOL_CONTACT_PASSWORD;
  const profiles = { enterprise: 'smtp.qiye.aliyun.com', personal: 'smtp.aliyun.com', hongkong: 'smtphk.qiye.aliyun.com' };
  const host = profiles[process.env.QUICKKOL_CONTACT_PROFILE || 'enterprise'];
  if (email !== 'support@quickkol.com' || !password || !host) {
    throw Object.assign(new Error('Support mail is not configured'), { code: 'CONTACT_CONFIG' });
  }
  const transport = nodemailer.createTransport({
    host, port: 465, secure: true, auth: { user: email, pass: password },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    logger: false, debug: false, disableFileAccess: true, disableUrlAccess: true,
  });
  try {
    const result = await transport.sendMail({ ...message, from: email, to: email });
    if (!result.accepted?.length) throw Object.assign(new Error('No accepted recipient'), { code: 'EENVELOPE' });
  } finally {
    transport.close();
  }
}
