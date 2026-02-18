// app/api/chat/route.ts
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { buildContext } from "@/lib/buildContext";

// Round-robin tracking
let lastSuccessfulProviderIndex = -1;

// Rate limiting per provider
const RATE_LIMITS = {
    OpenAI: { rpm: 30, windowMs: 60_000 },
    Groq: { rpm: 60, windowMs: 60_000 },
    DeepSeek: { rpm: 40, windowMs: 60_000 },
    "OpenRouter-Free": { rpm: 20, windowMs: 60_000 },
};

interface RateLimitState {
    count: number;
    resetTime: number;
}

const rateLimitStore: Record<string, RateLimitState> = {};

function isRateLimited(providerName: string): boolean {
    const limit = RATE_LIMITS[providerName as keyof typeof RATE_LIMITS];
    if (!limit) return false;

    const now = Date.now();
    let state = rateLimitStore[providerName];

    if (!state || now > state.resetTime) {
        state = { count: 1, resetTime: now + limit.windowMs };
        rateLimitStore[providerName] = state;
        return false;
    }

    if (state.count >= limit.rpm) {
        return true;
    }

    state.count++;
    return false;
}

// Providers list (same as before)
const providers = [
    {
        name: "Groq",
        client: new OpenAI({
            apiKey: process.env.GROQ_API_KEY!,
            baseURL: "https://api.groq.com/openai/v1",
        }),
        model: "llama-3.3-70b-versatile", // still good
    },
    {
        name: "Groq-Mixtral",
        client: new OpenAI({
            apiKey: process.env.GROQ_API_KEY!,
            baseURL: "https://api.groq.com/openai/v1",
        }),
        model: "mixtral-8x7b-32768", // reliable fallback
    },
    {
        name: "DeepSeek",
        client: new OpenAI({
            apiKey: process.env.DEEPSEEK_API_KEY!,
            baseURL: "https://api.deepseek.com",
        }),
        model: "deepseek-chat", // or "deepseek-reasoner" if you have balance
    },
    {
        name: "OpenRouter-Free",
        client: new OpenAI({
            apiKey: process.env.OPENROUTER_API_KEY!,
            baseURL: "https://openrouter.ai/api/v1",
        }),
        model: "meta-llama/llama-3.2-3b-instruct:free", // active free model
    }
];

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();
        const dynamicContext = await buildContext();

        const SYSTEM_PROMPT = `You are Favour Dumkwu's personal AI assistant — a highly capable, professional, and friendly helper.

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

You are not Favour — you are his trusted AI assistant.`; // your full prompt

        let attemptCount = 0;
        let currentIndex = (lastSuccessfulProviderIndex + 1) % providers.length;

        let lastError: any = null;

        while (attemptCount < providers.length) {
            const provider = providers[currentIndex];
            attemptCount++;

            if (isRateLimited(provider.name)) {
                console.log(`[Rate Limit] Skipping ${provider.name}`);
                currentIndex = (currentIndex + 1) % providers.length;
                continue;
            }

            try {
                console.log(`[Chat] Trying ${provider.name} (${provider.model})`);

                const stream = await provider.client.chat.completions.create({
                    model: provider.model,
                    stream: true,
                    temperature: 0.7,
                    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
                });

                lastSuccessfulProviderIndex = currentIndex;

                const encoder = new TextEncoder();
                const readableStream = new ReadableStream({
                    async start(controller) {
                        try {
                            for await (const chunk of stream) {
                                const token = chunk.choices[0]?.delta?.content || "";
                                if (token) controller.enqueue(encoder.encode(token));
                            }
                        } catch (err) {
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
                        "X-AI-Provider": provider.name,
                        "X-AI-Model": provider.model,
                    },
                });
            } catch (err: any) {
                console.error(`[Chat] ${provider.name} failed:`, err.message);
                lastError = err;
                currentIndex = (currentIndex + 1) % providers.length;
            }
        }

        return NextResponse.json(
            { error: "All available AI providers are currently limited or unavailable." },
            { status: 503 }
        );
    } catch (error) {
        console.error("Chat API error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}