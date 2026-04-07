// app/api/sendEmail/route.ts
import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';
import { rateLimiter } from '@/lib/rateLimiter';

// ⏱ Helper: wrap sendMail with timeout
function sendMailWithTimeout(
    transporter: nodemailer.Transporter,
    mailOptions: nodemailer.SendMailOptions,
    timeoutMs: number
) {
    return Promise.race([
        transporter.sendMail(mailOptions),
        new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Email send timeout')), timeoutMs)
        ),
    ]);
}

export async function POST(req: Request) {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';

    try {
        // 🚦 Rate limiting
        if (!rateLimiter(ip)) {
            return NextResponse.json(
                { error: 'Too many requests. Please try again later.' },
                { status: 429 }
            );
        }

        const { user_name, user_email, message } = await req.json();

        // 📬 Create transporter with built-in timeouts
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
            connectionTimeout: 5000, // time to establish connection
            greetingTimeout: 5000,   // time to receive greeting
            socketTimeout: 5000,     // inactivity timeout
        });

        // ✉️ Send email with timeout protection
        await sendMailWithTimeout(
            transporter,
            {
                from: `"Website Contact Form" <${process.env.SMTP_USER}>`,
                replyTo: user_email,
                to: process.env.SMTP_USER,
                subject: `🌐 Website Message | ${user_name}`,
                headers: {
                    'X-Source': 'Portfolio Website',
                },
                html: `
          <h3>New message from your website</h3>

          <p><strong>Name:</strong> ${user_name}</p>
          <p><strong>Email:</strong> ${user_email}</p>

          <p><strong>Message:</strong></p>
          <p>${message}</p>

          <hr />

          <p style="font-size:12px; color:gray;">
              📍 Sent from your personal website <br/>
              🔗 https://favourdumkwu.com <br/>
              🕒 ${new Date().toLocaleString()}
          </p>
        `,
            },
            5000 // ⏱ fallback timeout (5 seconds)
        );

        return NextResponse.json(
            { message: 'Email sent successfully' },
            { status: 200 }
        );
    } catch (error: any) {
        console.error('Error sending email:', error);

        const message =
            error.message === 'Email send timeout'
                ? 'Email service is taking too long. Please try again.'
                : 'Failed to send email';

        return NextResponse.json({ error: message }, { status: 500 });
    }
}