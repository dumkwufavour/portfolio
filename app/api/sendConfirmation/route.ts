// app/api/sendConfirmation/route.ts
import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    const { user_name, user_email } = await req.json();

    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: user_email,
            subject: 'Thanks for reaching out!',
            html: `
        <h2>Hi ${user_name},</h2>
        <p>Thanks for your message! I'll get back to you as soon as possible.</p>
        <p>— Favour</p>
      `,
        });

        return NextResponse.json({ message: 'Confirmation sent' }, { status: 200 });
    } catch (error) {
        console.error('Error sending confirmation email:', error);
        return NextResponse.json({ error: 'Failed to send confirmation' }, { status: 500 });
    }
}
