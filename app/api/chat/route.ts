import { NextRequest, NextResponse } from "next/server";
import {
  RateLimiter,
  readLimitedBody,
  validateMessages,
} from "@/lib/chat-guard";
import { SYSTEM_PROMPT } from "@/lib/chat-persona";

export const maxDuration = 30;
const clients = new RateLimiter();
const budget = new RateLimiter(120, 3_600_000, 1);
const reply = (error: string, status: number) =>
  NextResponse.json(
    { error },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...(status === 429 ? { "Retry-After": "60" } : {}),
      },
    },
  );

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return reply("Origin not allowed", 403);
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .startsWith("application/json")
  )
    return reply("Expected application/json", 415);
  let body: unknown;
  try {
    body = await readLimitedBody(request);
  } catch (error) {
    return reply(
      error instanceof RangeError ? "Request too large" : "Invalid JSON body",
      error instanceof RangeError ? 413 : 400,
    );
  }
  const messages = validateMessages(
    body && typeof body === "object" && "messages" in body
      ? body.messages
      : null,
  );
  if (!messages) return reply("Invalid messages", 400);
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return reply("Chat is temporarily unavailable", 503);
  // Only trust proxy-provided addresses when that proxy is explicitly trusted.
  const forwarded =
    process.env.VERCEL === "1" || process.env.TRUST_PROXY === "true";
  const client = forwarded
    ? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
    : "local";
  if (!clients.allow(client) || !budget.allow("requests"))
    return reply("Too many requests. Please try again later.", 429);
  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.timeout(15_000),
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
          model: "llama-3.3-70b-versatile",
          max_completion_tokens: 512,
        }),
      },
    );
    if (!response.ok)
      return reply(
        "Chat is temporarily unavailable",
        response.status === 429 ? 429 : 502,
      );
    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string") return reply("Invalid chat response", 502);
    return NextResponse.json(
      { choices: [{ message: { role: "assistant", content } }] },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return reply(
      "Chat is temporarily unavailable",
      error instanceof Error &&
        (error.name === "TimeoutError" || error.name === "AbortError")
        ? 504
        : 502,
    );
  }
}
