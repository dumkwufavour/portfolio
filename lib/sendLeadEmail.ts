import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function sendLeadEmail({
    name,
    email,
    message,
    ip,
    userAgent,
    success,
    leadScore

}: {
    name: string;
    email: string;
    message: string;
    ip?: string;
    userAgent?: string;
    success: boolean;
    leadScore?: number;
}) {
    const result = await resend.emails.send({
        from: "AI Assistant <ai@yourdomain.com>",
        to: "your-email@gmail.com",
        replyTo: email,
        subject: `New Lead — ${name}`,
        html: `
            <h2>New Message</h2>
            <p><b>Name:</b> ${name}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Message:</b> ${message}</p>
            <hr />
            <small>
                IP: ${ip || "unknown"} <br/>
                Device: ${userAgent || "unknown"}
            </small>
        `,
    });

    if (result.error) {
        throw new Error(result.error.message);
    }

    return {
        success: true,
        leadScore: 87,
    };
}