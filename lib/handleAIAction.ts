import { sendLeadEmail } from "@/lib/sendLeadEmail";

export async function handleAIAction(
    json: any,
    meta: {
        ip?: string;
        userAgent?: string;
    }
) {
    if (!json || typeof json !== "object") return null;

    if (json.action !== "send_email") return null;

    const name = json.name?.trim();
    const email = json.email?.trim();
    const message = json.message?.trim();

    if (!name || !email || !message) return null;

    await sendLeadEmail({
        name,
        email,
        message,
        success: true,
        leadScore: 87,
        ip: meta.ip || "unknown",
        userAgent: meta.userAgent || "unknown",
    });

    return json.response || "Message sent successfully.";
}