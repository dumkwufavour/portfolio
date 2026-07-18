export const tools = [
    {
        type: "function" as const,
        function: {
            name: "send_lead_email",
            description: "Send a lead email",
            parameters: {
                type: "object" as const,
                properties: {
                    name: { type: "string" },
                    email: { type: "string" },
                    message: { type: "string" },
                },
                required: ["name", "email", "message"],
            },
        },
    },
];