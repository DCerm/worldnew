import { NextResponse } from "next/server";
import { getCommunityMenuLinks } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ links: await getCommunityMenuLinks() }, { headers: { "Cache-Control": "no-store" } });
}
