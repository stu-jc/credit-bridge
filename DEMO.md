# CreditBridge — 2-minute demo walkthrough

A scripted run-through of the golden path. Run before recording a pitch or live-demoing.

## Prerequisites

1. **Convex backend running** — `npx convex dev` (uses local backend on port 3212).
2. **Seeded data** — call the `seed` mutation once: `npx convex run seed:default` (or via the dashboard). All AI features still work without it; seed makes the landing metrics non-zero from the start.
3. **OpenAI API key** — set `OPENAI_API_KEY` on the Convex deployment for extraction, embeddings, matching reasoning, and approval pack generation. Without it, seeded data still renders but AI actions return a clear "AI features require an OPENAI_API_KEY…" message.
4. **Next.js dev server** — `npm run dev` → http://localhost:3000.

## Two-minute pitch flow

### 1. Landing page (~20 s) — `/`

Open the home page. Read the headline:

> "CreditBridge turns subject outlines into approval-ready evidence."

Point out the live metrics (subject count, university count, approved-match count) and the hero card showing a real ranked match from the database. Frame the problem: exchange credit transfer is slow because every student starts from scratch — CreditBridge captures and reuses each approval decision.

### 2. Institution ingest (~30 s) — `/institution/upload`

Click **Institution** in the nav, then **Upload outline**.

A sample outline is pre-pasted (NTU CZ4042 Pattern Recognition and Deep Learning). Click **Extract structured fields**.

What to narrate while it runs:
- Outline saved to Convex (`uploadedFiles` row).
- GPT extracts: code, title, learning outcomes, topics, prerequisites, assessment weights.
- The structured record is committed to the `subjects` table and an embedding is generated automatically.

When the green "Valid outline" panel appears, point out:
- Tags showing outcome / topic / assessment counts.
- Any `missing_fields` flagged for the academic reviewer (the model never invents data).

### 3. Student search (~30 s) — `/student` → `/student/search`

Click **Student** in the nav, leave the default UTS subject (Machine Learning) selected, click **Rank host subjects**.

If matches don't already exist for that subject, the page auto-runs `findMatches.find` — narrate it:
- Convex vector search retrieves the top 10 semantic candidates.
- Structured scoring (5 weighted factors) re-ranks them.
- Top 3 get a GPT explanation; the rest fall back to a deterministic template.

Point out the ranked list with score badges and recommendation pills.

### 4. Match detail (~20 s) — `/matches/[id]`

Click the top match. Highlight:
- Score breakdown (learning outcomes / topics / assessment / level / credit).
- Strengths and risks pulled from the GPT reasoning step.
- Side-by-side comparison panel.

### 5. Generate approval pack — hero moment (~25 s) — `/approval-pack/[id]`

Click **Generate approval pack**. The button shows "Generating approval pack…" while GPT produces the full pack. On success the page redirects to the new pack.

Point out:
- Comparison table grounded in actual subject fields.
- Learning outcome alignment, risk flags, missing-information checklist.
- Justification paragraph the academic reviewer can paste straight into a credit-transfer form.

Click **Print** to show the print-ready stylesheet, or **Export pack** to download a self-contained HTML file the institution can attach to their case file.

### 6. Institution approval (~15 s) — back to `/matches/[id]`

Click **Back to match detail**, then click **Approve**. The status pill updates and the match becomes a reusable prior approval — the next student searching for this equivalency sees it as previously approved evidence.

Close by returning to `/institution`: the prior-approvals metric has incremented.

## Failure paths worth showing if asked

- Paste an obviously wrong document on the upload page → controlled "invalid outline" state with a reason, no crash.
- Unset `OPENAI_API_KEY` and try to extract or generate → user-facing "AI features require an OPENAI_API_KEY…" message instead of a stack trace.
- Re-run **Re-match** on the search page to demonstrate idempotent suggestions (existing host_subject_ids are skipped).
