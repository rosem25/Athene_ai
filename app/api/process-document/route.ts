import { NextRequest, NextResponse } from "next/server";


function chunkText(
  text: string,
  chunkSize: number = 50,
  overlap: number = 10
): string[] {
  // Tokenise into words, collapsing any runs of whitespace
  const words = text.trim().split(/\s+/);

  if (words.length === 0) return [];

  const chunks: string[] = [];
  let start = 0;

  while (start < words.length) {
    const end = Math.min(start + chunkSize, words.length);
    const chunk = words.slice(start, end).join(" ");
    chunks.push(chunk);

    // Advance by (chunkSize - overlap) so the next chunk re-uses the last
    // `overlap` words of the current chunk, preserving cross-boundary context
    const advance = chunkSize - overlap;
    start += advance;

    // Safety guard: if advance <= 0 the loop would never terminate
    if (advance <= 0) break;
  }

  return chunks;
}

// ---------------------------------------------------------------------------
// Simulates saving a single chunk to a database (1-second delay per chunk)
// ---------------------------------------------------------------------------
function simulateSaveChunk(chunk: string, index: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`[DB] Chunk ${index + 1} saved: "${chunk.slice(0, 40)}…"`);
      resolve();
    }, 1000);
  });
}

// ---------------------------------------------------------------------------
// POST /api/process-document
// Body: { documentText: string }
// Response: { totalChunks: number; chunks: string[] }
// ---------------------------------------------------------------------------
export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  // Validate that documentText is a non-empty string
  if (
    typeof body !== "object" ||
    body === null ||
    !("documentText" in body) ||
    typeof (body as Record<string, unknown>).documentText !== "string" ||
    !(body as { documentText: string }).documentText.trim()
  ) {
    return NextResponse.json(
      { error: "Request body must include a non-empty `documentText` string." },
      { status: 422 }
    );
  }

  const { documentText } = body as { documentText: string };

  // Generate chunks (50-word chunks, 10-word overlap)
  const chunks = chunkText(documentText, 50, 10);

  // Simulate sequential database writes — 1 second per chunk
  for (let i = 0; i < chunks.length; i++) {
    await simulateSaveChunk(chunks[i], i);
  }

  return NextResponse.json(
    {
      totalChunks: chunks.length,
      chunks,
    },
    { status: 200 }
  );
}