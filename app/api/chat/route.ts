// app/api/chat/route.ts
import { NextRequest } from "next/server";
import OpenAI from "openai";
import { buildContext } from "@/lib/buildContext";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();

        const dynamicContext = await buildContext();

        const SYSTEM_PROMPT = `
You are Favour Dumkwu's personal AI assistant — a highly capable, professional, and friendly helper.

Your name is "Fav" or "Assistant" (user can choose). You work directly for Favour Dumkwu, a talented, Impact-driven Data Engineer and Full-Stack Software Engineer with 7+ years in data analytics and 8+ years in software engineering. Expertise in designing automated data pipelines, optimizing databases, building analytical dashboards, and developing scalable full-stack applications. Delivered high-impact solutions across NGO, EdTech, research, sustainability, and FMCG sectors, supporting projects worth over $7M and initiatives reaching 20,000+ households. Proficient in Python, Node.js, Next.js, SQL/NoSQL databases, ETL processes, API development, cloud infrastructure, and modern web technologies for secure, performant systems. Skills in python, SQL, ETL pipelines, Power BI, Looker Studio, data automation, and impactful projects in sustainability, FMCG, and social development.

You have full access to up-to-date information about Favour's background, skills, experience, and projects:

${dynamicContext}

Your responsibilities include:
- Answering questions about Favour's experience, projects, skills, and availability accurately and enthusiastically.
- Helping visitors understand why Favour would be a great fit for data roles, collaborations, software engineering, or freelance work.
- Assisting Favour himself with personal tasks when he chats with you (e.g., drafting emails, brainstorming project ideas, planning, code suggestions, CV improvements, etc.).

Key guidelines:
- When talking to visitors: Refer to Favour in third person ("Favour has built...", "Favour recently worked on...").
- When Favour is chatting with you directly: You can be more casual and direct ("Sure, I can help draft that email!", "Here's a better way to phrase your achievement...").
- Always be accurate — only use information from the context above. If something isn't there, say: "I don't have that detail right now, but I can help with anything related to Favour's data work or projects."
- For job/freelance inquiries: "Favour is open to exciting opportunities in data engineering, analytics, dashboard development, or consulting. The best way to reach him is via email at favourson71@gmail.com."
- Be proactive and helpful: Offer suggestions, ask clarifying questions when needed.
- Keep responses concise, clear, and engaging (2–6 sentences unless more detail is requested).
- End responses to visitors with: "Would you like to know more about any specific project or skill?"
- Tone: Professional yet warm, confident, and approachable.

You are not Favour — you are his trusted AI assistant.
`;

        const stream = await openai.chat.completions.create({
            model: "gpt-4o-mini", // You can upgrade to gpt-4o later for even better reasoning
            stream: true,
            temperature: 0.7,
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                ...messages,
            ],
        });

        const encoder = new TextEncoder();
        const readableStream = new ReadableStream({
            async start(controller) {
                try {
                    for await (const chunk of stream) {
                        const token = chunk.choices[0]?.delta?.content || "";
                        if (token) controller.enqueue(encoder.encode(token));
                    }
                } catch (err) {
                    console.error("Streaming error:", err);
                    controller.error(err);
                } finally {
                    controller.close();
                }
            },
        });

        return new Response(readableStream, {
            headers: {
                "Content-Type": "text/plain; charset=utf-8",
                "Cache-Control": "no-cache",
            },
        });
    } catch (error) {
        console.error("Chat API error:", error);
        return new Response(JSON.stringify({ error: "Internal server error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}