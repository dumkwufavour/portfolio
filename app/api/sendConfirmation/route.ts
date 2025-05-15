// app/api/sendConfirmation/route.ts
import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { user_name, user_email } = await req.json();

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        await transporter.sendMail({
            from: `"Favour Dumkwu" <${process.env.SMTP_USER}>`, // ✅ Use display name
            to: user_email,
            replyTo: process.env.SMTP_USER, // ✅ Don't set replyTo to user_email (suspicious)
            subject: 'Thanks for reaching out!',
            text: `Hi ${user_name},\n\nThanks for your message! I'll get back to you as soon as possible.\n\n— Favour`, // ✅ Plain text fallback
            html: `
                <div style="font-family: Arial, sans-serif; font-size: 15px; line-height: 1.5;">
                    <p>Hi ${user_name},</p>
                    <p>Thanks for your message! I'll get back to you as soon as possible.</p>
                    <p>— Favour</p>
                </div>
            `,
        });

        return NextResponse.json({ message: 'Confirmation sent' }, { status: 200 });
    } catch (error) {
        console.error('Error sending confirmation email:', error);
        return NextResponse.json({ error: 'Failed to send confirmation' }, { status: 500 });
    }
}
