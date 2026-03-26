// lib/discord.ts
export async function sendDiscord(message: string) {
    try {
        if (!process.env.DISCORD_WEBHOOK_URL) return;

        await fetch(process.env.DISCORD_WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                content: message,
            }),
        });
    } catch (err) {
        console.error("Discord alert failed:", err);
    }
}