# Phase 4: Embeddings and Matching

## Context

The structured scoring algorithm exists in `lib/matching/scoring.ts` (fully implemented, 5-factor weighted formula) but is never called in the live app. Search results come from pre-seeded matches. The `embedding` field exists on the subjects schema but is never populated. No vector index is defined. Phase 4 builds a real matching pipeline: generate embeddings → retrieve candidates → score them → explain top matches with GPT.

## What already exists

| Component | File | Status |
|-----------|------|--------|
| Scoring algorithm | `lib/matching/scoring.ts` | Complete — `structuredScore()`, `rankSubjects()`, `recommendationForScore()` |
| Embedding field on schema | `convex/schema.ts` | Defined (`embedding: optional(v.array(v.float64()))`) but no vector index |
| `embedding_text` field | `convex/schema.ts` | Defined and populated during seed/extraction |
| Match creation | `convex/matches.ts` | `create()` accepts all scoring breakdown fields |
| `reasonAboutMatch()` | `lib/ai/openai-placeholders.ts` | Function exists, calls OpenAI, returns raw response (stub/mock) |
| Match reasoning prompt | `lib/ai/prompts.ts` | `buildSubjectMatchingPrompt()` fully defined |
| Search results page | `app/student/search/page.tsx` | Renders matches but loads from pre-seeded DB data |

## Step 1: Add vector index to schema

**File:** `convex/schema.ts`

- Add a vector index on the `subjects` table for the `embedding` field
- Convex vector search syntax:
```ts
subjects: defineTable({...})
  .index("by_university", ["university"])
  .index("by_code", ["code"])
  .vectorIndex("by_embedding", {
    vectorField: "embedding",
    dimensions: 1536, // text-embedding-3-small, or 3072 for text-embedding-3-large
    filterFields: ["university"],
  }),
```
- Choose embedding dimensions based on the OpenAI model (1536 for `text-embedding-3-small`, 3072 for `text-embedding-3-large`). `text-embedding-3-small` is fine for a hackathon.

## Step 2: Create embedding generation action

**Create:** `convex/generateEmbedding.ts`

- Convex `action` that takes a subject ID, reads its `embedding_text`, calls OpenAI embeddings API, then stores the vector back via `ctx.runMutation`
- Use OpenAI's `client.embeddings.create({ model: "text-embedding-3-small", input: embeddingText })`
- Store result in subject's `embedding` field via `subjects.update()`
- Also create a bulk variant that processes all subjects missing embeddings (for seeded data)

## Step 3: Generate embeddings for all seeded subjects

- Run the bulk embedding action after seed to populate vectors for all 10 subjects
- Verify via Convex dashboard that `embedding` arrays are populated

## Step 4: Create matching action

**Create:** `convex/findMatches.ts`

- Convex `action` that takes a home subject ID and finds matches:
  1. Read the home subject and its embedding
  2. Run `ctx.vectorSearch("subjects", "by_embedding", { vector: homeEmbedding, limit: 10, filter: q => q.neq("university", homeUniversity) })` to get candidate pool from other universities
  3. For each candidate, run `structuredScore(home, candidate)` from `lib/matching/scoring.ts`
  4. Rank by score, take top 5
  5. For top 3 candidates (score >= 45), call `reasonAboutMatch(home, candidate)` for GPT explanation
  6. Create `Match` records via `ctx.runMutation(api.matches.create, ...)` with all scoring breakdown fields
- Return the created match IDs

**Important:** `structuredScore` runs on plain JS data (no DB access needed), so it can execute inside the action. Only `reasonAboutMatch` requires OpenAI calls.

## Step 5: Wire search page to trigger matching

**File:** `app/student/search/page.tsx`

- When a student selects a home subject and clicks search:
  - Call the `findMatches` action via `useAction(api.findMatches.find)`
  - Show loading state while matching runs
  - Once complete, query the created matches via `useQuery(api.matches.listForHomeSubject, { home_subject_id })`
  - Results are real, dynamically computed matches — not pre-seeded
- Add a "Re-match" button to recompute if desired
- Keep pre-seeded matches working too (they'll show up in the same query)

## Step 6: Hook into subject extraction (Phase 3 integration)

- After Phase 3 extracts a new subject, automatically generate its embedding
- In `convex/extractSubject.ts`, after creating the subject, call the embedding action
- New subjects are then searchable via vector search immediately

## Verification

1. Run bulk embedding generation — all 10 subjects get vectors
2. Student search for "UTS Machine Learning" → vector search finds NTU/NUS candidates → structured scoring ranks them → GPT explains top matches
3. Scores should roughly match demo data (91 for NTU PRDL, 88 for NUS ML, etc.)
4. New matches appear in DB with full scoring breakdowns
5. Uploading a new subject (Phase 3) → embedding auto-generated → searchable immediately
