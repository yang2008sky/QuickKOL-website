import { createContactHandler } from '../server/contact-handler.js';
import { sendSupportMail } from '../server/contact-mail.js';
import { validateCreatorApplication } from '../server/creator-application.js';

const origins = ['https://www.quickkol.com', 'https://quickkol.com'];
if (process.env.VERCEL_ENV !== 'production' && process.env.VERCEL_URL) origins.push(`https://${process.env.VERCEL_URL}`);

export default createContactHandler(async (application) => {
  await sendSupportMail({
    replyTo: application.email,
    messageId: `<creator-${application.requestId}@quickkol.com>`,
    subject: '[QuickKOL] Creator application',
    text: JSON.stringify({ submittedAt: new Date().toISOString(), ...application }, null, 2),
  });
}, { origins, validate: validateCreatorApplication });
