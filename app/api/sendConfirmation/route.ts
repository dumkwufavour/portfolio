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
            from: `"Favour Dumkwu" <${process.env.SMTP_USER}>`,
            to: user_email,
            replyTo: process.env.SMTP_USER,
            subject: 'Thank You for Getting in Touch',
            text: `Dear ${user_name},\n\nThank you for reaching out and for your interest. I have received your message and will review it carefully.\n\nI will get back to you as soon as possible, typically within 1-2 business days.\n\nBest regards,\nFavour Dumkwu`,
            html: `
                <div style="font-family: Arial, sans-serif; font-size: 15px; line-height: 1.6; color: #333;">
                    <p>Dear ${user_name},</p>
                    
                    <p>Thank you for reaching out and for your interest.</p>
                    
                    <p>I have received your message and will review it carefully. You can expect a response from me as soon as possible, typically within 1–2 business days.</p>
                    
                    <p>Best regards,<br>
                    <strong>Favour Dumkwu</strong><br/></p>
                    <p>https://favourdumkwu.com</p>
                </div>
            `,
        });

        return NextResponse.json({ message: 'Confirmation sent' }, { status: 200 });
    } catch (error) {
        console.error('Error sending confirmation email:', error);
        return NextResponse.json({ error: 'Failed to send confirmation' }, { status: 500 });
    }
}