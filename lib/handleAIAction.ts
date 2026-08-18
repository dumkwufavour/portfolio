// lib/handleAIAction.ts

import { sendLeadEmail } from "@/lib/sendLeadEmail";

/**
 * Arguments passed to the send_lead_email AI tool.
 */
export interface SendLeadEmailArguments {
    name: string;
    email: string;
    message: string;
}

/**
 * Result returned after an AI action is processed.
 */
export interface AIActionResult {
    success: boolean;
    message: string;
    leadScore?: number;
}

/**
 * Metadata associated with the visitor/request.
 */
export interface AIActionMeta {
    ip?: string;
    userAgent?: string;
}

/**
 * Handles actions requested by the AI.
 *
 * The third argument is intentionally optional so this remains
 * compatible with the existing chat route.
 */
export async function handleAIAction(
    action: string | SendLeadEmailArguments,
    args: SendLeadEmailArguments | AIActionMeta,
    meta?: AIActionMeta
): Promise<AIActionResult> {
    let emailArgs: SendLeadEmailArguments;
    let requestMeta: AIActionMeta;

    /*
     * Support both calling patterns:
     *
     * 1. handleAIAction(arguments, meta)
     *
     * 2. handleAIAction("send_email", arguments, meta)
     *
     * Your current route appears to use the second pattern.
     */

    if (typeof action === "string") {
        emailArgs = args as SendLeadEmailArguments;
        requestMeta = meta || {};
    } else {
        emailArgs = action;
        requestMeta = args as AIActionMeta;
    }

    // -------------------------------------------------------------------------
    // Validate action
    // -------------------------------------------------------------------------

    if (typeof action === "string" && action !== "send_email") {
        return {
            success: false,
            message: "Unknown AI action.",
        };
    }

    // -------------------------------------------------------------------------
    // Extract and sanitize arguments
    // -------------------------------------------------------------------------

    const name =
        typeof emailArgs?.name === "string"
            ? emailArgs.name.trim()
            : "";

    const email =
        typeof emailArgs?.email === "string"
            ? emailArgs.email.trim()
            : "";

    const message =
        typeof emailArgs?.message === "string"
            ? emailArgs.message.trim()
            : "";

    // -------------------------------------------------------------------------
    // Required fields
    // -------------------------------------------------------------------------

    if (!name || !email || !message) {
        return {
            success: false,
            message:
                "I need your name, email address, and message before I can send this.",
        };
    }

    // -------------------------------------------------------------------------
    // Email validation
    // -------------------------------------------------------------------------

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return {
            success: false,
            message:
                "The email address provided doesn't appear to be valid.",
        };
    }

    // -------------------------------------------------------------------------
    // Send email
    // -------------------------------------------------------------------------

    try {
        const result = await sendLeadEmail({
            name,
            email,
            message,
            success: true,
            leadScore: 87,
            ip: requestMeta.ip || "unknown",
            userAgent: requestMeta.userAgent || "unknown",
        });

        if (!result.success) {
            return {
                success: false,
                message:
                    "I couldn't send your message right now. Please try again later.",
                leadScore: result.leadScore,
            };
        }

        return {
            success: true,
            message:
                "Your message has been sent successfully to My Boss. He'll be able to follow up with you using the email address you provided.",
            leadScore: result.leadScore,
        };
    } catch (error) {
        console.error(
            "[AI Action] Failed to send lead email:",
            error
        );

        return {
            success: false,
            message:
                "I couldn't send your message right now. Please try again later.",
        };
    }
}