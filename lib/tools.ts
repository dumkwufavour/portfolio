// lib/tools.ts

import type { ChatCompletionTool } from "openai/resources/chat/completions";

export const tools: ChatCompletionTool[] = [
    {
        type: "function",
        function: {
            name: "send_lead_email",
            description:
                "Send a contact message from a website visitor to My Boss, Favour Dumkwu. Use this ONLY when the visitor explicitly wants to contact, message, hire, collaborate with, or send an inquiry to My Boss AND you have all three required pieces of information: their name, email address, and message.",
            parameters: {
                type: "object",
                properties: {
                    name: {
                        type: "string",
                        description:
                            "The visitor's full name.",
                    },
                    email: {
                        type: "string",
                        description:
                            "The visitor's email address.",
                    },
                    message: {
                        type: "string",
                        description:
                            "The message the visitor wants to send to My Boss.",
                    },
                },
                required: [
                    "name",
                    "email",
                    "message",
                ],
                additionalProperties: false,
            },
        },
    },
];