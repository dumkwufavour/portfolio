// app/api/sendEmail/route.ts
import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import { rateLimiter } from '@/lib/rateLimiter'; // ✅ Ensure this path is correct

export async function POST(req: Request) {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';

    try {
        if (!rateLimiter(ip)) {
            return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
        }

        const { user_name, user_email, message } = await req.json();

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        await transporter.sendMail({
            from: `"${user_name}" <${user_email}>`,
            to: process.env.SMTP_USER,
            subject: `New Message from ${user_name}`,
            html: `
                <h3>Message from ${user_name} (${user_email})</h3>
                <p>${message}</p>
            `,
        });

        return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }
}
