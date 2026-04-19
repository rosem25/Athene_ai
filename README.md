# Athene AI — Take-Home Assessment

A Next.js 14 app built as part of the Athene AI engineering assessment. The task was to implement two core mechanics that reflect how the product actually works under the hood.

## What I built

### Task 1 — RAG Document Chunker (Backend API)

A POST endpoint at `/api/process-document` that takes a raw document string and splits it into overlapping chunks, simulating how a RAG pipeline would prepare text before embedding it into a vector database.

The chunking logic splits the text into roughly 50-word chunks with a 10-word overlap between each one. The overlap is intentional — it makes sure a sentence that falls at the boundary of two chunks isn't completely lost in either one. Each chunk is then saved to a simulated database with a 1-second delay per chunk using `setTimeout`.

**Request**
```json
POST /api/process-document
{ "documentText": "your text here..." }
```

**Response**
```json
{
  "totalChunks": 7,
  "chunks": ["chunk one...", "chunk two...", "..."]
}
```

### Task 2 — HITL Approval Card (Frontend)

A React client component (`PendingActionCard.tsx`) that simulates the human-in-the-loop email approval flow. When Athene AI drafts an email, it doesn't send it automatically — it surfaces a card for the user to review and approve first.

The card has three states: `pending`, `sending`, and `approved`. The email fields (To, Subject, Body) are fully editable before approval. Once you hit Approve, the fields lock, a 2-second send is simulated, and the card turns green. There's also a Reset button to start over.

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS

## Running locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

No API keys or environment variables needed — everything is mocked with `setTimeout`.