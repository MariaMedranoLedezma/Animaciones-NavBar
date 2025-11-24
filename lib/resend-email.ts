import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY;
const resendEmailAddress = process.env.RESEND_EMAIL_ADDRESS;

const resend = new Resend(resendApiKey);

if (!resendApiKey) {
    throw new Error('Missing RESEND_API_KEY environment variable');
}

if (!resendEmailAddress) {
    throw new Error('Missing RESEND_EMAIL_ADDRESS environment variable');
}

interface SendEmailValues {
    to: string;
    subject: string;
    react?: React.ReactNode;
}

export async function sendEmail({ to, subject, react }: SendEmailValues) {
    await resend.emails.send({
        from: resendEmailAddress!,
        to,
        subject,
        react,
    });
}
