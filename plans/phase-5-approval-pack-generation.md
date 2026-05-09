# Phase 5: Approval Pack Generation

## Context

The approval pack UI is fully built (`app/approval-pack/[id]/page.tsx`) and renders beautifully with seeded data. But there's no way to generate a new pack — `generateApprovalPack()` exists in `lib/ai/openai-placeholders.ts` but is never called. Phase 5 makes the "Generate approval pack" button on the match detail page actually work.

## What already exists

| Component | File | Status |
|-----------|------|--------|
| Approval pack UI | `app/approval-pack/[id]/page.tsx` | Fully rendered — comparison table, alignment, risk flags, justification |
| `generateApprovalPack()` | `lib/ai/openai-placeholders.ts` | Function exists, calls OpenAI with correct prompt |
| Approval pack prompt | `lib/ai/prompts.ts` | `buildApprovalPackPrompt()` fully defined, expects JSON with all pack fields |
| Pack storage | `convex/approvalPacks.ts` | `save()` mutation, `get()`, `getByMatch()` queries |
| Match detail page | `app/matches/[id]/page.tsx` | Has "Generate approval pack" link/button |
| Pack schema | `convex/schema.ts` | Full schema with comparison_table, alignment, risk_flags, etc. |

## Step 1: Create approval pack generation action

**Create:** `convex/generatePack.ts`

- Convex `action` that takes a `match_id`:
  1. Read the match via `ctx.runQuery`
  2. Read home and host subjects via `ctx.runQuery`
  3. Call `generateApprovalPack(homeSubject, hostSubject, match)` from `lib/ai/openai-placeholders.ts`
  4. Parse the OpenAI JSON response into the `ApprovalPack` shape
  5. Save via `ctx.runMutation(api.approvalPacks.save, { match_id, ...parsedFields })`
  6. Return the created pack ID

## Step 2: Add response parser for approval packs

**Create or extend:** `lib/ai/parse-approval-pack.ts`

- Parse and validate the OpenAI response into the exact shape `approvalPacks.save()` expects:
  - `comparison_table`: array of `{ area, home, host, note }`
  - `learning_outcome_alignment`: string[]
  - `assessment_comparison`: string
  - `credit_workload_comparison`: string
  - `prerequisite_notes`: string
  - `risk_flags`: string[]
  - `missing_information`: string[]
  - `justification_paragraph`: string
- Default missing fields to empty arrays/strings

## Step 3: Wire "Generate approval pack" button on match detail page

**File:** `app/matches/[id]/page.tsx`

- The match detail page already has a link/button for generating the approval pack
- Change it to call `useAction(api.generatePack.generate)` with the match ID
- Show loading state ("Generating approval pack...") while GPT processes
- On success, redirect to `/approval-pack/[packId]`
- If a pack already exists for this match (check via `useQuery(api.approvalPacks.getByMatch)`), show "View approval pack" instead of "Generate"

## Step 4: Make approval pack page work with generated packs

**File:** `app/approval-pack/[id]/page.tsx`

- Should already work if the generated pack has the right shape (same fields as seeded data)
- Verify all sections render correctly with AI-generated content
- Add a "Regenerate" button that creates a new pack (in case the first one is poor quality)

## Verification

1. Go to `/matches/[id]` for a match that has no approval pack
2. Click "Generate approval pack" → loading spinner → GPT generates content
3. Redirected to `/approval-pack/[newPackId]`
4. All sections render: comparison table, learning outcome alignment, risk flags, missing info, justification
5. Back on match detail, button now says "View approval pack"
6. Content is source-grounded (references actual subject fields, not hallucinated)
