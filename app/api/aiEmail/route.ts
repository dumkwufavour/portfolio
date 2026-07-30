// app/api/aiEmail/route.ts

import { NextRequest, NextResponse } from "next/server";
import { sendLeadEmail } from "@/lib/sendLeadEmail";
import { rateLimiter } from "@/lib/rateLimiter";
import { emailRateLimiter } from "@/lib/emailRateLimiter";
import { Resend } from 'resend';

// Add a fallback string so it passes Vercel's build checks safely
const resend = new Resend(process.env.RESEND_API_KEY);

function getClientIp(req: Request) {
    const forwarded = req.headers.get("x-forwarded-for");
    return forwarded ? forwarded.split(",")[0] : "unknown";
}

function isSpam(message: string) {
    const spamKeywords = [
        "http://",
        "https://",
        "crypto",
        "bitcoin",
        "porn",
        "viagra",
        "loan",
        "free money",
        "click here",
    ];

    return spamKeywords.some((word) =>
        message.toLowerCase().includes(word)
    );
}

export async function POST(req: NextRequest) {
    const ip = getClientIp(req);

    // General API rate limit
    if (!rateLimiter(ip)) {
        return NextResponse.json(
            {
                success: false,
                error: "Too many requests",
            },
            { status: 429 }
        );
    }

    try {
        const body = await req.json();

        const name = body?.name?.trim();
        const email = body?.email?.trim();
        const message = body?.message?.trim();

        // Validation
        if (!name || !email || !message) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Missing fields",
                },
                { status: 400 }
            );
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Invalid email",
                },
                { status: 400 }
            );
        }

        // Dedicated email spam protection
        const emailKey = email.toLowerCase();

        const ipAllowed = emailRateLimiter(ip);
        const emailAllowed = emailRateLimiter(emailKey);

        if (!ipAllowed || !emailAllowed) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Email limit exceeded. Please try again later.",
                },
                { status: 429 }
            );
        }

        // Spam detection
        if (isSpam(message)) {
            return NextResponse.json(
                {
                    success: false,
                    error: "Spam detected",
                },
                { status: 400 }
            );
        }

        // Send email
        const result = await sendLeadEmail({
            name,
            email,
            message,
            ip,
            success: true,
            leadScore: 87,
            userAgent: req.headers.get("user-agent") || "unknown",
        });

        return NextResponse.json({
            success: true,
            leadScore: result.leadScore,
        });
    } catch (err: any) {
        console.error("AI Email Error:", err);

        return NextResponse.json(
            {
                success: false,
                error: "Internal server error",
            },
            { status: 500 }
        );
    }
}