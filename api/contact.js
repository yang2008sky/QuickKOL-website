import { sendSupportMail } from '../server/contact-mail.js';
import { createContactHandler } from '../server/contact-handler.js';
import { contactMetadata, createContactNotification } from '../server/contact-contract.js';

const origins = ['https://www.quickkol.com', 'https://quickkol.com'];
if (process.env.VERCEL_ENV !== 'production' && process.env.VERCEL_URL) origins.push(`https://${process.env.VERCEL_URL}`);

export default createContactHandler(async (submission) => {
  const secret = process.env.QUICKKOL_CONTACT_SIGNING_SECRET;
  if (!secret) throw Object.assign(new Error('Contact service is not configured'), { code: 'CONTACT_CONFIG' });
  const contact = contactMetadata(submission);
  await sendSupportMail({
    replyTo: submission.email,
    messageId: `<contact-${submission.requestId}@quickkol.com>`,
    subject: `[QuickKOL Contact] ${contact.topicLabel} — ${submission.name}`,
    ...createContactNotification(submission, secret),
  });
}, { origins });
