import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json(
      { error: "URL parameter is required" },
      { status: 400 }
    );
  }

  try {
    // For now, return a fixed number of pages
    // In a real implementation, you would use a library like pdf-lib
    // to determine the actual number of pages in the PDF
    return NextResponse.json({ pageCount: 10 });
  } catch (error) {
    console.error("Error getting PDF page count:", error);
    return NextResponse.json(
      { error: "Failed to get PDF page count" },
      { status: 500 }
    );
  }
}
