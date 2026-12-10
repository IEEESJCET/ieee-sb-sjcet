import { NextRequest, NextResponse } from "next/server";
import { readFallbackGalleryImage } from "@/lib/gallery";

export async function GET(request: NextRequest) {
  const name = request.nextUrl.searchParams.get("name");
  if (!name) {
    return NextResponse.json({ error: "Missing image name" }, { status: 400 });
  }

  const file = await readFallbackGalleryImage(name);
  if (!file) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(file.data), {
    headers: {
      "Content-Type": file.contentType,
      "Cache-Control": "public, max-age=3600",
    },
  });
}

