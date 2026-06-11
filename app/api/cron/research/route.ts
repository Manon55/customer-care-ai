import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { addItem } from "@/app/lib/storage";
import type { ContentItem } from "@/app/lib/types";
import { randomUUID } from "crypto";

export const maxDuration = 60;

export async function GET(req: NextRequest) {
  // Verify cron secret to prevent unauthorized calls
  const secret = req.headers.get("authorization");
  if (process.env.CRON_SECRET && secret !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "ANTHROPIC_API_KEY not set" }, { status: 503 });
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });

  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `Today is ${today}. Search for 3 new research reports, studies, or significant news items published in the past 7 days about AI in customer care or customer service.

Return ONLY a valid JSON array with this exact structure (no markdown, no explanation):
[
  {
    "title": "...",
    "summary": "One sentence summary of key finding",
    "link": "https://...",
    "tag": "Publisher name",
    "date": "Mon YYYY",
    "type": "research"
  }
]

Focus on credible sources: Gartner, McKinsey, Forrester, Zendesk, Salesforce, Deloitte, Harvard Business Review, MIT, academic journals. If nothing new in 7 days, look for the most recent available.`,
      },
    ],
  });

  const text = response.content[0].type === "text" ? response.content[0].text : "";

  let items: Omit<ContentItem, "id" | "source" | "addedAt">[] = [];
  try {
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (jsonMatch) items = JSON.parse(jsonMatch[0]);
  } catch {
    return NextResponse.json({ error: "Failed to parse AI response", raw: text }, { status: 500 });
  }

  const added: ContentItem[] = [];
  for (const item of items) {
    const full: ContentItem = {
      ...item,
      id: randomUUID(),
      source: "ai",
      addedAt: new Date().toISOString(),
    };
    await addItem(full);
    added.push(full);
  }

  return NextResponse.json({ added: added.length, items: added });
}
