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

const PROVIDER_NAME = "Google Gemini";
const MODEL_NAME = "gemini-3.5-flash-lite";

// -----------------------------------------------------------------------------
// OpenAI client
// -----------------------------------------------------------------------------

const client = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY!,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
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
        console.error("[Gemini API Error]", error);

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