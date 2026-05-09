# Phase 6: Polish

## Context

The app works end-to-end. Phase 6 is about making it demo-ready for a 3-minute hackathon pitch. Focus on smoothness, empty states, error handling, and the demo script.

## Step 1: Add loading and empty states across all pages

**Files:** All page components

- Every `useQuery` call can return `undefined` (loading) — ensure all pages show a skeleton or spinner, not a blank screen or crash
- Empty states: "No subjects found", "No matches yet — run a search", "No approval pack generated"
- Error boundaries: wrap pages in error boundaries so a single failed query doesn't crash the app

## Step 2: Add fallback for missing OpenAI key

**Files:** Action files (`convex/extractSubject.ts`, `convex/findMatches.ts`, `convex/generatePack.ts`)

- If `OPENAI_API_KEY` is not set, return a clear error message instead of crashing
- UI should show "AI features require an OpenAI API key" rather than a generic error
- Demo still works with seeded data even without AI

## Step 3: Polish the landing page

**File:** `app/page.tsx`

- Ensure metrics pull from live DB (subject count, match count, approved count)
- Hero example card should use a real match from DB, not hardcoded values
- Verify all CTAs link to correct pages

## Step 4: Polish navigation and flow

**Files:** `components/navigation.tsx`, all pages

- Ensure back buttons work on every page
- Breadcrumb-style context: "Institution > Upload > Extraction Result"
- Active nav state for current page
- Smooth transitions between pages in the demo flow

## Step 5: Make print/export buttons functional on approval pack page

**File:** `app/approval-pack/[id]/page.tsx`

- "Print" button: `window.print()` with a print-specific CSS stylesheet
- "Export" button: generate a simple text/HTML download of the pack content
- These are the "hero moment" — they should work in the demo

## Step 6: Add a demo script / walkthrough

**Create:** `DEMO.md` (or add to README)

- Step-by-step demo flow for the 3-minute pitch:
  1. Landing page — explain the problem (30s)
  2. Institution uploads a subject outline → AI extracts structured data (30s)
  3. Student searches for credit matches → ranked results with explanations (45s)
  4. Match detail page → scoring breakdown, strengths, risks (30s)
  5. Generate approval pack → hero moment (30s)
  6. Show approval workflow → institution approves (15s)
- Include which URLs to navigate to and what to click
- Note any pre-requisites (seeded data, API key)

## Step 7: Verify the golden path end-to-end

Run through the entire demo flow without stopping:

1. Landing page loads with real metrics
2. Student dashboard → select subject → search → results appear
3. Click top match → detail page with scoring
4. Generate approval pack → pack renders with all sections
5. Back to institution → review queue → approve a match
6. No errors, no blank screens, no stale data

## Files modified (summary)

| File | Action |
|------|--------|
| All page components | **Edit** — loading/empty states |
| All action files | **Edit** — OpenAI key fallback |
| `app/page.tsx` | **Edit** — live metrics, dynamic hero card |
| `components/navigation.tsx` | **Edit** — active states, polish |
| `app/approval-pack/[id]/page.tsx` | **Edit** — print/export functionality |
| `DEMO.md` | **Create** — demo walkthrough script |

## Dependency chain

```
Phase 4 (Embeddings & Matching)
  └─ requires Phase 3 (AI extraction) for new subjects
  └─ requires Phase 2 (Convex integration) for DB reads/writes

Phase 5 (Approval Pack Generation)
  └─ requires Phase 4 (needs matches to generate packs for)
  └─ can also work with seeded matches independently

Phase 6 (Polish)
  └─ requires all prior phases to be functional
  └─ can start partially in parallel (loading states, nav polish)
```
