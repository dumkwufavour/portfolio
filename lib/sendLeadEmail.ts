import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendLeadEmail({
    name,
    email,
    message,
    ip,
    userAgent,
    success,
    leadScore,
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
        from: "AI Assistant <ai@favourdumkwu.com>",
        to: "favourson71@gmail.com",
        replyTo: email,
        subject: `New Lead — ${name}`,
        html: `
            <h2>New Message from AI Assistant</h2>

            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>

            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, "<br />")}</p>

            <hr />

            <small>
                IP: ${ip || "unknown"}<br />
                Device: ${userAgent || "unknown"}<br />
                Lead Score: ${leadScore ?? "N/A"}
            </small>
        `,
    });

    if (result.error) {
        console.error("[Resend Error]", result.error);

        throw new Error(result.error.message);
    }

    console.log("[Lead Email Sent]", {
        id: result.data?.id,
        name,
        email,
    });

    return {
        success: true,
        leadScore: leadScore ?? 87,
        id: result.data?.id,
    };
}