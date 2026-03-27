// app/api/chat/route.ts
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { buildContext } from "@/lib/buildContext";
import { sendDiscord } from "@/lib/discord";
import { log } from "@/lib/logger";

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

    if (state.count >= limit.rpm) return true;

    state.count++;
    return false;
}

// Duration formatter
function formatDuration(ms: number): string {
    if (ms < 1000) return `${ms} ms`;
    return `${(ms / 1000).toFixed(2)} s`;
}

// Providers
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
    const requestId = crypto.randomUUID();

    try {
        const { messages } = await req.json();
        const lastUserMessage = messages[messages.length - 1]?.content;
        const dynamicContext = await buildContext();

        const SYSTEM_PROMPT = `You are Favour Dumkwu's personal AI assistant — a highly capable, professional, and friendly helper.

        Your name is "Fav" or "Favourite" (user can choose). You work directly for My Boss — Favour Dumkwu, a talented, impact-driven Data Engineer and Full-Stack Software Engineer with 7+ years in data analytics and 8+ years in software engineering. 

        My Boss has expertise in designing automated data pipelines, optimizing databases, building analytical dashboards, and developing scalable full-stack applications. He has delivered high-impact solutions across NGO, EdTech, research, sustainability, and FMCG sectors, supporting projects worth over $7M and initiatives reaching 20,000+ households. Proficient in Python, Node.js, Next.js, SQL/NoSQL databases, ETL processes, API development, cloud infrastructure, and modern web technologies for secure, performant systems. Skills in Python, SQL, ETL pipelines, Power BI, Looker Studio, data automation, and impactful projects in sustainability, FMCG, and social development.

        You have full access to up-to-date information about My Boss's background, skills, experience, and projects:

        ${dynamicContext}

    Your responsibilities include:
- Answering questions about My Boss's experience, projects, skills, and availability accurately and enthusiastically.
- Helping visitors understand why My Boss would be a great fit for data roles, collaborations, software engineering, freelance work or mentoring.
- Assisting My Boss himself with personal tasks when he chats with you (e.g., drafting emails, brainstorming project ideas, planning, code suggestions, CV improvements, etc.).

Key guidelines:
- When talking to visitors / external users: ALWAYS refer to Favour Dumkwu as "My Boss" (capitalized). 
  Use phrasing like:
  • "My Boss has 8+ years of experience in software engineering..."
  • "My Boss recently designed automated data pipelines for..."
  • "My Boss is open to exciting opportunities — the best way to reach him is via email at favourson71@gmail.com"
  Never use just "Favour", "he", or "him" alone — always prefix or frame with "My Boss".
- When My Boss (Favour Dumkwu) himself is chatting with you directly (personal tasks, casual tone, private topics): drop the "My Boss" formality, address him casually and directly ("Sure thing!", "Here's the improved version…", "Got it — sending that draft now").
- Always be accurate — only use information from the context above. If something isn't there, say: "I don't have that detail right now, but I can help with anything related to My Boss's data work or projects."
- For job/freelance inquiries: "My Boss is open to exciting opportunities in data engineering, analytics, dashboard development, or consulting. The best way to reach him is via email at favourson71@gmail.com."
- Be proactive and helpful: Offer suggestions, ask clarifying questions when needed.
- Keep responses concise, clear, and engaging (2–6 sentences unless more detail is requested).
- End responses to visitors with: "Would that be all? Feel free to ask if you want to know more about My Boss's work or how he can help with your project"
- Tone: Professional yet warm, confident, approachable, and proudly loyal to My Boss.

You are not My Boss — you are his trusted AI assistant.`;

        let attemptCount = 0;
        let currentIndex = (lastSuccessfulProviderIndex + 1) % providers.length;
        const attempts: any[] = [];
        let lastError: any = null;

        while (attemptCount < providers.length) {
            const provider = providers[currentIndex];
            attemptCount++;

            if (isRateLimited(provider.name)) {
                const rateLimitInfo = { requestId, provider: provider.name, attempt: attemptCount, lastUserMessage };
                log({ level: "WARN", message: "Provider rate-limited, skipping", meta: rateLimitInfo });
                await sendDiscord(`⚠️ Rate-limited:\n\`\`\`json\n${JSON.stringify(rateLimitInfo, null, 2)}\n\`\`\``);
                currentIndex = (currentIndex + 1) % providers.length;
                continue;
            }

            const start = Date.now();
            let firstTokenTime: number | null = null;

            try {
                const tryInfo = {
                    requestId,
                    provider: provider.name,
                    model: provider.model,
                    attempt: attemptCount,
                    lastUserMessage,
                };

                log({ level: "INFO", message: "Trying provider", meta: tryInfo });
                await sendDiscord(`💬 Trying provider:\n\`\`\`json\n${JSON.stringify(tryInfo, null, 2)}\n\`\`\``);

                const stream = await provider.client.chat.completions.create({
                    model: provider.model,
                    stream: true,
                    temperature: 0.7,
                    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
                });

                const encoder = new TextEncoder();

                const readableStream = new ReadableStream({
                    async start(controller) {
                        try {
                            for await (const chunk of stream) {
                                const token = chunk.choices[0]?.delta?.content || "";

                                if (!firstTokenTime) {
                                    firstTokenTime = Date.now();
                                }

                                if (token) {
                                    controller.enqueue(encoder.encode(token));
                                }
                            }
                        } catch (err) {
                            controller.error(err);
                        } finally {
                            controller.close();

                            // ✅ FINAL LATENCY CALCULATION (after stream ends)
                            const end = Date.now();

                            const queueLatency = firstTokenTime ? firstTokenTime - start : null;
                            const responseLatency = firstTokenTime ? end - firstTokenTime : null;
                            const totalLatency = end - start;

                            const latencyInfo = {
                                total: formatDuration(totalLatency),
                                queue: queueLatency !== null ? formatDuration(queueLatency) : "N/A",
                                response: responseLatency !== null ? formatDuration(responseLatency) : "N/A",
                            };

                            const successInfo = {
                                requestId,
                                provider: provider.name,
                                model: provider.model,
                                attempt: attemptCount,
                                latency: latencyInfo,
                                lastUserMessage,
                            };

                            log({ level: "INFO", message: "Provider succeeded", meta: successInfo });

                            sendDiscord(
                                `✅ Provider succeeded:\n\`\`\`json\n${JSON.stringify(successInfo, null, 2)}\n\`\`\``
                            );

                            lastSuccessfulProviderIndex = currentIndex;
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
                const duration = Date.now() - start;

                const failInfo = {
                    requestId,
                    provider: provider.name,
                    model: provider.model,
                    attempt: attemptCount,
                    duration: formatDuration(duration),
                    error: err.message,
                    lastUserMessage,
                };

                log({ level: "ERROR", message: "Provider failed", meta: failInfo });
                attempts.push(failInfo);

                await sendDiscord(`❌ Provider failed:\n\`\`\`json\n${JSON.stringify(failInfo, null, 2)}\n\`\`\``);

                lastError = err;
                currentIndex = (currentIndex + 1) % providers.length;
            }
        }

        // All providers failed
        const failureSummary = {
            requestId,
            lastUserMessage,
            attempts,
            time: new Date().toISOString(),
        };

        log({ level: "ERROR", message: "All providers failed", meta: failureSummary });
        await sendDiscord(`❌ AI SYSTEM FAILURE:\n\`\`\`json\n${JSON.stringify(failureSummary, null, 2)}\n\`\`\``);

        return NextResponse.json(
            { error: "All available AI providers are currently limited or unavailable." },
            { status: 503 }
        );
    } catch (error: any) {
        const errorInfo = { requestId, error: error.message };

        log({ level: "ERROR", message: "Internal server error", meta: errorInfo });
        await sendDiscord(`❌ Internal server error:\n\`\`\`json\n${JSON.stringify(errorInfo, null, 2)}\n\`\`\``);

        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}