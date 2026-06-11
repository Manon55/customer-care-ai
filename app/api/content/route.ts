import { NextRequest, NextResponse } from "next/server";
import { getItems, addItem, deleteItem } from "@/app/lib/storage";
import type { ContentItem } from "@/app/lib/types";
import { randomUUID } from "crypto";

export async function GET() {
  const items = await getItems();
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const item: ContentItem = {
    id: randomUUID(),
    type: body.type ?? "research",
    source: "user",
    title: body.title,
    summary: body.summary ?? "",
    link: body.link,
    pdfUrl: body.pdfUrl,
    tag: body.tag ?? "Added",
    date: new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" }),
    addedAt: new Date().toISOString(),
  };
  await addItem(item);
  return NextResponse.json(item, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  await deleteItem(id);
  return NextResponse.json({ ok: true });
}
