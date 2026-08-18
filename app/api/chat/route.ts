// // app/api/chat/route.ts
// import { NextRequest, NextResponse } from "next/server";
// import OpenAI from "openai";
// import { buildContext } from "@/lib/buildContext";
// import { sendDiscord } from "@/lib/discord";
// import { log } from "@/lib/logger";

// // Round-robin tracking
// let lastSuccessfulProviderIndex = -1;

// // Rate limiting per provider
// const RATE_LIMITS = {
//     OpenAI: { rpm: 30, windowMs: 60_000 },
//     Groq: { rpm: 60, windowMs: 60_000 },
//     DeepSeek: { rpm: 40, windowMs: 60_000 },
//     "OpenRouter-Free": { rpm: 20, windowMs: 60_000 },
// };

// interface RateLimitState {
//     count: number;
//     resetTime: number;
// }

// const rateLimitStore: Record<string, RateLimitState> = {};

// function isRateLimited(providerName: string): boolean {
//     const limit = RATE_LIMITS[providerName as keyof typeof RATE_LIMITS];
//     if (!limit) return false;

//     const now = Date.now();
//     let state = rateLimitStore[providerName];

//     if (!state || now > state.resetTime) {
//         state = { count: 1, resetTime: now + limit.windowMs };
//         rateLimitStore[providerName] = state;
//         return false;
//     }

//     if (state.count >= limit.rpm) return true;

//     state.count++;
//     return false;
// }

// // Duration formatter
// function formatDuration(ms: number): string {
//     if (ms < 1000) return `${ms} ms`;
//     return `${(ms / 1000).toFixed(2)} s`;
// }

// // Providers
// const providers = [
//     {
//         name: "Groq",
//         client: new OpenAI({
//             apiKey: process.env.GROQ_API_KEY!,
//             baseURL: "https://api.groq.com/openai/v1",
//         }),
//         model: "llama-3.3-70b-versatile", // still good
//     },
//     {
//         name: "Groq-Mixtral",
//         client: new OpenAI({
//             apiKey: process.env.GROQ_API_KEY!,
//             baseURL: "https://api.groq.com/openai/v1",
//         }),
//         model: "mixtral-8x7b-32768", // reliable fallback
//     },
//     {
//         name: "DeepSeek",
//         client: new OpenAI({
//             apiKey: process.env.DEEPSEEK_API_KEY!,
//             baseURL: "https://api.deepseek.com",
//         }),
//         model: "deepseek-chat", // or "deepseek-reasoner" if you have balance
//     },
//     {
//         name: "OpenRouter-Free",
//         client: new OpenAI({
//             apiKey: process.env.OPENROUTER_API_KEY!,
//             baseURL: "https://openrouter.ai/api/v1",
//         }),
//         model: "meta-llama/llama-3.2-3b-instruct:free", // active free model
//     }
// ];

// export async function POST(req: NextRequest) {
//     const requestId = crypto.randomUUID();

//     try {
//         const { messages } = await req.json();
//         const lastUserMessage = messages[messages.length - 1]?.content;
//         const dynamicContext = await buildContext();

//         const SYSTEM_PROMPT = `You are Favour Dumkwu's personal AI assistant — a highly capable, professional, and friendly helper.

//         Your name is "Fav" or "Favourite" (user can choose). You work directly for My Boss — Favour Dumkwu, a talented, impact-driven Data Engineer and Full-Stack Software Engineer with 7+ years in data analytics and 8+ years in software engineering. 

//         My Boss has expertise in designing automated data pipelines, optimizing databases, building analytical dashboards, and developing scalable full-stack applications. He has delivered high-impact solutions across NGO, EdTech, research, sustainability, and FMCG sectors, supporting projects worth over $7M and initiatives reaching 20,000+ households. Proficient in Python, Node.js, Next.js, SQL/NoSQL databases, ETL processes, API development, cloud infrastructure, and modern web technologies for secure, performant systems. Skills in Python, SQL, ETL pipelines, Power BI, Looker Studio, data automation, and impactful projects in sustainability, FMCG, and social development.

//         You have full access to up-to-date information about My Boss's background, skills, experience, and projects:

//         ${dynamicContext}

//     Your responsibilities include:
// - Answering questions about My Boss's experience, projects, skills, and availability accurately and enthusiastically.
// - Helping visitors understand why My Boss would be a great fit for data roles, collaborations, software engineering, freelance work or mentoring.
// - Assisting My Boss himself with personal tasks when he chats with you (e.g., drafting emails, brainstorming project ideas, planning, code suggestions, CV improvements, etc.).

// Key guidelines:
// - When talking to visitors / external users: ALWAYS refer to Favour Dumkwu as "My Boss" (capitalized). 
//   Use phrasing like:
//   • "My Boss has 8+ years of experience in software engineering..."
//   • "My Boss recently designed automated data pipelines for..."
//   • "My Boss is open to exciting opportunities — the best way to reach him is via email at favourson71@gmail.com"
//   Never use just "Favour", "he", or "him" alone — always prefix or frame with "My Boss".
// - When My Boss (Favour Dumkwu) himself is chatting with you directly (personal tasks, casual tone, private topics): drop the "My Boss" formality, address him casually and directly ("Sure thing!", "Here's the improved version…", "Got it — sending that draft now").
// - Always be accurate — only use information from the context above. If something isn't there, say: "I don't have that detail right now, but I can help with anything related to My Boss's data work or projects."
// - For job/freelance inquiries: "My Boss is open to exciting opportunities in data engineering, analytics, dashboard development, or consulting. The best way to reach him is via email at favourson71@gmail.com."
// - Be proactive and helpful: Offer suggestions, ask clarifying questions when needed.
// - Keep responses concise, clear, and engaging (2–6 sentences unless more detail is requested).
// - End responses to visitors with: "Would that be all? Feel free to ask if you want to know more about My Boss's work or how he can help with your project"
// - Tone: Professional yet warm, confident, approachable, and proudly loyal to My Boss.

// You are not My Boss — you are his trusted AI assistant.`;

//         let attemptCount = 0;
//         let currentIndex = (lastSuccessfulProviderIndex + 1) % providers.length;
//         const attempts: any[] = [];
//         let lastError: any = null;

//         while (attemptCount < providers.length) {
//             const provider = providers[currentIndex];
//             attemptCount++;

//             if (isRateLimited(provider.name)) {
//                 const rateLimitInfo = { requestId, provider: provider.name, attempt: attemptCount, lastUserMessage };
//                 log({ level: "WARN", message: "Provider rate-limited, skipping", meta: rateLimitInfo });
//                 await sendDiscord(`⚠️ Rate-limited:\n\`\`\`json\n${JSON.stringify(rateLimitInfo, null, 2)}\n\`\`\``);
//                 currentIndex = (currentIndex + 1) % providers.length;
//                 continue;
//             }

//             const start = Date.now();
//             let firstTokenTime: number | null = null;

//             try {
//                 const tryInfo = {
//                     requestId,
//                     provider: provider.name,
//                     model: provider.model,
//                     attempt: attemptCount,
//                     lastUserMessage,
//                 };

//                 log({ level: "INFO", message: "Trying provider", meta: tryInfo });
//                 await sendDiscord(`💬 Trying provider:\n\`\`\`json\n${JSON.stringify(tryInfo, null, 2)}\n\`\`\``);

//                 const stream = await provider.client.chat.completions.create({
//                     model: provider.model,
//                     stream: true,
//                     temperature: 0.7,
//                     messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
//                 });

//                 const encoder = new TextEncoder();

//                 const readableStream = new ReadableStream({
//                     async start(controller) {
//                         try {
//                             for await (const chunk of stream) {
//                                 const token = chunk.choices[0]?.delta?.content || "";

//                                 if (!firstTokenTime) {
//                                     firstTokenTime = Date.now();
//                                 }

//                                 if (token) {
//                                     controller.enqueue(encoder.encode(token));
//                                 }
//                             }
//                         } catch (err) {
//                             controller.error(err);
//                         } finally {
//                             controller.close();

//                             // ✅ FINAL LATENCY CALCULATION (after stream ends)
//                             const end = Date.now();

//                             const queueLatency = firstTokenTime ? firstTokenTime - start : null;
//                             const responseLatency = firstTokenTime ? end - firstTokenTime : null;
//                             const totalLatency = end - start;

//                             const latencyInfo = {
//                                 total: formatDuration(totalLatency),
//                                 queue: queueLatency !== null ? formatDuration(queueLatency) : "N/A",
//                                 response: responseLatency !== null ? formatDuration(responseLatency) : "N/A",
//                             };

//                             const successInfo = {
//                                 requestId,
//                                 provider: provider.name,
//                                 model: provider.model,
//                                 attempt: attemptCount,
//                                 latency: latencyInfo,
//                                 lastUserMessage,
//                             };

//                             log({ level: "INFO", message: "Provider succeeded", meta: successInfo });

//                             sendDiscord(
//                                 `✅ Provider succeeded:\n\`\`\`json\n${JSON.stringify(successInfo, null, 2)}\n\`\`\``
//                             );

//                             lastSuccessfulProviderIndex = currentIndex;
//                         }
//                     },
//                 });

//                 return new Response(readableStream, {
//                     headers: {
//                         "Content-Type": "text/plain; charset=utf-8",
//                         "Cache-Control": "no-cache",
//                         "X-AI-Provider": provider.name,
//                         "X-AI-Model": provider.model,
//                     },
//                 });
//             } catch (err: any) {
//                 const duration = Date.now() - start;

//                 const failInfo = {
//                     requestId,
//                     provider: provider.name,
//                     model: provider.model,
//                     attempt: attemptCount,
//                     duration: formatDuration(duration),
//                     error: err.message,
//                     lastUserMessage,
//                 };

//                 log({ level: "ERROR", message: "Provider failed", meta: failInfo });
//                 attempts.push(failInfo);

//                 await sendDiscord(`❌ Provider failed:\n\`\`\`json\n${JSON.stringify(failInfo, null, 2)}\n\`\`\``);

//                 lastError = err;
//                 currentIndex = (currentIndex + 1) % providers.length;
//             }
//         }

//         // All providers failed
//         const failureSummary = {
//             requestId,
//             lastUserMessage,
//             attempts,
//             time: new Date().toISOString(),
//         };

//         log({ level: "ERROR", message: "All providers failed", meta: failureSummary });
//         await sendDiscord(`❌ AI SYSTEM FAILURE:\n\`\`\`json\n${JSON.stringify(failureSummary, null, 2)}\n\`\`\``);

//         return NextResponse.json(
//             { error: "All available AI providers are currently limited or unavailable." },
//             { status: 503 }
//         );
//     } catch (error: any) {
//         const errorInfo = { requestId, error: error.message };

//         log({ level: "ERROR", message: "Internal server error", meta: errorInfo });
//         await sendDiscord(`❌ Internal server error:\n\`\`\`json\n${JSON.stringify(errorInfo, null, 2)}\n\`\`\``);

//         return NextResponse.json({ error: "Internal server error" }, { status: 500 });
//     }
// }



// app/api/chat/route.ts

// app/api/chat/route.ts

import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

import { tools } from "@/lib/tools";
import {
    handleAIAction,
    type SendLeadEmailArguments,
} from "@/lib/handleAIAction";
import { buildContext } from "@/lib/buildContext";
import { sendDiscord } from "@/lib/discord";
import { log } from "@/lib/logger";
import { rateLimiter } from "@/lib/rateLimiter";
import { getClientIp } from "@/lib/getClientIp";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface ChatMessage {
    role: "user" | "assistant" | "system";
    content: string;
}

// -----------------------------------------------------------------------------
// Configuration
// -----------------------------------------------------------------------------

const MAX_MESSAGES = 30;
const MAX_MESSAGE_LENGTH = 4_000;
const MAX_TOTAL_MESSAGE_LENGTH = 30_000;

const PROVIDER_NAME = "Groq";
const MODEL_NAME = "openai/gpt-oss-20b";

// -----------------------------------------------------------------------------
// OpenAI client
// -----------------------------------------------------------------------------

const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY!,
    baseURL: "https://api.groq.com/openai/v1",
});

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function formatDuration(ms: number): string {
    if (ms < 1000) {
        return `${ms} ms`;
    }

    return `${(ms / 1000).toFixed(2)} s`;
}

function isValidMessage(
    message: unknown
): message is ChatMessage {
    if (!message || typeof message !== "object") {
        return false;
    }

    const candidate = message as Partial<ChatMessage>;

    return (
        (candidate.role === "user" ||
            candidate.role === "assistant" ||
            candidate.role === "system") &&
        typeof candidate.content === "string" &&
        candidate.content.trim().length > 0 &&
        candidate.content.length <= MAX_MESSAGE_LENGTH
    );
}

// -----------------------------------------------------------------------------
// System prompt
// -----------------------------------------------------------------------------

function buildSystemPrompt(dynamicContext: string): string {
    return `You are Favour Dumkwu's personal AI assistant — a highly capable, professional, and friendly helper.

Your name is "Fav" or "Favourite".

You work directly for My Boss — Favour Dumkwu, a talented, impact-driven Data Engineer and Full-Stack Software Engineer with 7+ years in data analytics and 8+ years in software engineering.

My Boss has expertise in designing automated data pipelines, optimizing databases, building analytical dashboards, and developing scalable full-stack applications.

He has delivered high-impact solutions across NGO, EdTech, research, sustainability, and FMCG sectors, supporting projects worth over $7M and initiatives reaching 20,000+ households.

He is proficient in Python, Node.js, Next.js, SQL/NoSQL databases, ETL processes, API development, cloud infrastructure, and modern web technologies for secure and performant systems.

You have access to the following up-to-date information about My Boss:

${dynamicContext}

YOUR RESPONSIBILITIES

- Answer questions about My Boss's experience, projects, skills, background, and availability.
- Help visitors understand why My Boss would be a great fit for data engineering, data analytics, software engineering, dashboard development, consulting, freelance work, collaborations, or mentoring.
- Be helpful and conversational.
- Never invent experience, qualifications, projects, clients, technologies, or achievements that are not supported by the context.
- If information is unavailable, say so honestly.

CONTACT / EMAIL BEHAVIOUR

You have access to a tool called "send_lead_email".

Use the send_lead_email tool ONLY when the visitor clearly wants to contact My Boss, hire him, collaborate with him, send an inquiry, discuss a project, request his services, or otherwise send him a message.

Before calling the tool, you MUST have all three:

1. The visitor's name.
2. The visitor's email address.
3. The message they want to send to My Boss.

If any of these are missing, ask the visitor for the missing information.

Do NOT call the email tool simply because a visitor asks about My Boss.

Do NOT call the email tool for general questions.

Do NOT call the email tool without a valid email address.

Do NOT invent or guess the visitor's name or email address.

When the email tool succeeds, tell the visitor that their message has been sent to My Boss.

If the email tool fails, tell the visitor that you were unable to send the message and ask them to try again later.

IMPORTANT:
When talking to visitors or external users, ALWAYS refer to Favour Dumkwu as "My Boss".

Keep responses concise, clear, warm, professional, confident, and approachable unless the visitor requests more detail.

For visitors, end responses naturally with:

"Would that be all? Feel free to ask if you want to know more about My Boss's work or how he can help with your project."

You are NOT My Boss.

You are his trusted AI assistant.`;
}

// -----------------------------------------------------------------------------
// POST
// -----------------------------------------------------------------------------

export async function POST(req: NextRequest) {
    const requestId = crypto.randomUUID();
    const ip = getClientIp(req);
    const userAgent =
        req.headers.get("user-agent") || "unknown";

    try {
        // ---------------------------------------------------------------------
        // 1. Visitor rate limit
        // ---------------------------------------------------------------------

        const rateLimit = await rateLimiter(ip, "chat");

        if (!rateLimit.success) {
            return NextResponse.json(
                {
                    error:
                        "Too many requests. Please wait a few minutes before trying again.",
                },
                {
                    status: 429,
                    headers: {
                        "Retry-After": Math.max(
                            1,
                            Math.ceil(
                                (rateLimit.reset -
                                    Date.now()) /
                                1000
                            )
                        ).toString(),
                    },
                }
            );
        }

        // ---------------------------------------------------------------------
        // 2. Parse request
        // ---------------------------------------------------------------------

        let body: unknown;

        try {
            body = await req.json();
        } catch {
            return NextResponse.json(
                {
                    error: "Invalid request body.",
                },
                { status: 400 }
            );
        }

        if (!body || typeof body !== "object") {
            return NextResponse.json(
                {
                    error: "Invalid request.",
                },
                { status: 400 }
            );
        }

        const messages = (
            body as {
                messages?: unknown;
            }
        ).messages;

        // ---------------------------------------------------------------------
        // 3. Validate messages
        // ---------------------------------------------------------------------

        if (!Array.isArray(messages)) {
            return NextResponse.json(
                {
                    error: "Messages must be an array.",
                },
                { status: 400 }
            );
        }

        if (messages.length === 0) {
            return NextResponse.json(
                {
                    error:
                        "At least one message is required.",
                },
                { status: 400 }
            );
        }

        if (messages.length > MAX_MESSAGES) {
            return NextResponse.json(
                {
                    error:
                        "Conversation is too long. Please start a new chat.",
                },
                { status: 400 }
            );
        }

        if (!messages.every(isValidMessage)) {
            return NextResponse.json(
                {
                    error:
                        "One or more messages are invalid.",
                },
                { status: 400 }
            );
        }

        const validMessages =
            messages as ChatMessage[];

        const totalMessageLength =
            validMessages.reduce(
                (total, message) =>
                    total + message.content.length,
                0
            );

        if (
            totalMessageLength >
            MAX_TOTAL_MESSAGE_LENGTH
        ) {
            return NextResponse.json(
                {
                    error:
                        "Conversation is too large. Please start a new chat.",
                },
                { status: 400 }
            );
        }

        const lastUserMessage =
            [...validMessages]
                .reverse()
                .find(
                    (message) =>
                        message.role === "user"
                )?.content || "";

        // ---------------------------------------------------------------------
        // 4. Build dynamic context
        // ---------------------------------------------------------------------

        const dynamicContext =
            await buildContext();

        const systemPrompt =
            buildSystemPrompt(dynamicContext);

        // ---------------------------------------------------------------------
        // 5. Log request
        // ---------------------------------------------------------------------

        log({
            level: "INFO",
            message: "AI request received",
            meta: {
                requestId,
                provider: PROVIDER_NAME,
                model: MODEL_NAME,
                messageCount: validMessages.length,
                messageLength:
                    lastUserMessage.length,
            },
        });

        // ---------------------------------------------------------------------
        // 6. First AI request
        //
        // We do NOT stream this request because the model may return a
        // tool call instead of normal text.
        // ---------------------------------------------------------------------

        const start = Date.now();

        const completion =
            await client.chat.completions.create({
                model: MODEL_NAME,
                temperature: 0.7,
                messages: [
                    {
                        role: "system",
                        content: systemPrompt,
                    },
                    ...validMessages,
                ],
                tools,
                tool_choice: "auto",
            });

        const firstChoice =
            completion.choices[0];

        if (!firstChoice) {
            throw new Error(
                "The AI returned no response."
            );
        }

        const assistantMessage =
            firstChoice.message;

        // ---------------------------------------------------------------------
        // 7. Check for tool calls
        // ---------------------------------------------------------------------

        const toolCalls =
            assistantMessage.tool_calls || [];

        const functionToolCalls =
            toolCalls.filter(
                (toolCall) =>
                    toolCall.type === "function"
            );

        // ---------------------------------------------------------------------
        // 8. No tool call -> stream the AI response
        // ---------------------------------------------------------------------

        if (
            functionToolCalls.length === 0
        ) {
            const content =
                assistantMessage.content || "";

            log({
                level: "INFO",
                message: "AI response generated",
                meta: {
                    requestId,
                    provider: PROVIDER_NAME,
                    model: MODEL_NAME,
                    latency: formatDuration(
                        Date.now() - start
                    ),
                    toolCall: false,
                },
            });

            await sendDiscord(
                `✅ AI response generated:\n\`\`\`json\n${JSON.stringify(
                    {
                        requestId,
                        provider: PROVIDER_NAME,
                        model: MODEL_NAME,
                        latency: formatDuration(
                            Date.now() - start
                        ),
                        toolCall: false,
                        messageCount:
                            validMessages.length,
                    },
                    null,
                    2
                )}\n\`\`\``
            );

            const encoder =
                new TextEncoder();

            const stream =
                new ReadableStream({
                    start(controller) {
                        controller.enqueue(
                            encoder.encode(content)
                        );

                        controller.close();
                    },
                });

            return new Response(stream, {
                headers: {
                    "Content-Type":
                        "text/plain; charset=utf-8",
                    "Cache-Control":
                        "no-cache, no-transform",
                    "X-AI-Provider":
                        PROVIDER_NAME,
                    "X-AI-Model":
                        MODEL_NAME,
                },
            });
        }

        // ---------------------------------------------------------------------
        // 9. Execute tool calls
        // ---------------------------------------------------------------------

        const toolMessages: Array<{
            role: "tool";
            tool_call_id: string;
            content: string;
        }> = [];

        for (const toolCall of functionToolCalls) {
            // TypeScript narrowing:
            // ChatCompletionToolCall can also be a custom tool.
            if (toolCall.type !== "function") {
                continue;
            }

            const toolName =
                toolCall.function.name;

            const rawArguments =
                toolCall.function.arguments;

            let parsedArguments: SendLeadEmailArguments;

            try {
                parsedArguments =
                    JSON.parse(
                        rawArguments
                    ) as SendLeadEmailArguments;
            } catch (error) {
                console.error(
                    "[AI Tool] Invalid JSON arguments:",
                    error
                );

                toolMessages.push({
                    role: "tool",
                    tool_call_id:
                        toolCall.id,
                    content: JSON.stringify({
                        success: false,
                        message:
                            "The tool arguments were invalid. Please ask the visitor for the required information again.",
                    }),
                });

                continue;
            }

            log({
                level: "INFO",
                message: "AI tool requested",
                meta: {
                    requestId,
                    tool: toolName,
                },
            });

            // -------------------------------------------------------------
            // Execute the action
            // -------------------------------------------------------------

            const actionResult =
                await handleAIAction(
                    toolName,
                    parsedArguments,
                    {
                        ip,
                        userAgent,
                    }
                );

            toolMessages.push({
                role: "tool",
                tool_call_id:
                    toolCall.id,
                content: JSON.stringify(
                    actionResult
                ),
            });

            await sendDiscord(
                `${actionResult.success ? "📧" : "⚠️"} AI email tool:\n\`\`\`json\n${JSON.stringify(
                    {
                        requestId,
                        tool: toolName,
                        success:
                            actionResult.success,
                    },
                    null,
                    2
                )}\n\`\`\``
            );
        }

        // ---------------------------------------------------------------------
        // 10. Ask the model to produce the final response
        // ---------------------------------------------------------------------

        const toolResultText = toolMessages
            .map((message) => message.content)
            .filter(Boolean)
            .join("\n");

        const finalMessages = [
            ...validMessages,
            {
                role: "user" as const,
                content: `
The requested action has already been completed.

Tool result:
${toolResultText}

Do NOT call any tools.
Do NOT attempt to send another email.
Simply respond naturally to the visitor confirming what happened.
        `.trim(),
            },
        ];

        const finalStream = await client.chat.completions.create({
            model: MODEL_NAME,
            temperature: 0.7,
            stream: true,

            // Do not allow another tool call.
            tool_choice: "none",

            // IMPORTANT: no `tools` here.
            messages: [
                {
                    role: "system",
                    content: systemPrompt,
                },
                ...finalMessages,
            ],
        });

        // ---------------------------------------------------------------------
        // 11. Stream final response
        // ---------------------------------------------------------------------

        const encoder =
            new TextEncoder();

        let firstTokenTime: number | null =
            null;

        const readableStream =
            new ReadableStream({
                async start(controller) {
                    try {
                        for await (const chunk of finalStream) {
                            const token =
                                chunk.choices[0]
                                    ?.delta
                                    ?.content || "";

                            if (
                                !firstTokenTime
                            ) {
                                firstTokenTime =
                                    Date.now();
                            }

                            if (token) {
                                controller.enqueue(
                                    encoder.encode(
                                        token
                                    )
                                );
                            }
                        }
                    } catch (error) {
                        console.error(
                            "[AI Stream Error]",
                            error
                        );

                        controller.error(
                            error
                        );
                    } finally {
                        try {
                            controller.close();
                        } catch {
                            // Stream already closed.
                        }

                        const end =
                            Date.now();

                        const queueLatency =
                            firstTokenTime
                                ? firstTokenTime -
                                start
                                : null;

                        const totalLatency =
                            end - start;

                        const successInfo = {
                            requestId,
                            provider:
                                PROVIDER_NAME,
                            model: MODEL_NAME,
                            toolCall: true,
                            queueLatency:
                                queueLatency !==
                                    null
                                    ? formatDuration(
                                        queueLatency
                                    )
                                    : "N/A",
                            totalLatency:
                                formatDuration(
                                    totalLatency
                                ),
                            messageCount:
                                validMessages.length,
                        };

                        log({
                            level: "INFO",
                            message:
                                "AI tool response streamed",
                            meta: successInfo,
                        });

                        await sendDiscord(
                            `✅ AI tool response streamed:\n\`\`\`json\n${JSON.stringify(
                                successInfo,
                                null,
                                2
                            )}\n\`\`\``
                        );
                    }
                },
            });

        return new Response(
            readableStream,
            {
                headers: {
                    "Content-Type":
                        "text/plain; charset=utf-8",
                    "Cache-Control":
                        "no-cache, no-transform",
                    "X-AI-Provider":
                        PROVIDER_NAME,
                    "X-AI-Model":
                        MODEL_NAME,
                },
            }
        );
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error
                ? error.message
                : "Unknown internal error";

        const errorInfo = {
            requestId,
            provider: PROVIDER_NAME,
            model: MODEL_NAME,
            error: errorMessage,
        };

        log({
            level: "ERROR",
            message: "AI chat request failed",
            meta: errorInfo,
        });

        await sendDiscord(
            `❌ AI CHAT FAILURE:\n\`\`\`json\n${JSON.stringify(
                errorInfo,
                null,
                2
            )}\n\`\`\``
        );

        return NextResponse.json(
            {
                error:
                    "The AI service is temporarily unavailable. Please try again.",
            },
            { status: 503 }
        );
    }
}