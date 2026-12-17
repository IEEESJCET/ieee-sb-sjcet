import { NextResponse } from "next/server";
import { getEventItems } from "@/lib/events";

export async function GET() {
  const items = await getEventItems();
  return NextResponse.json(
    { items },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
