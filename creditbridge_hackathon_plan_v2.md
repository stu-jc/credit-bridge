# CreditBridge Hackathon Build Plan

## 1. One-line concept

CreditBridge helps exchange students and universities turn messy subject outlines into clear, explainable credit-transfer recommendations.

Universities upload subject information. Students search for overseas equivalents or discover suitable host subjects. GPT-5.5 generates structured comparisons, risk flags, and approval-ready summaries while keeping final academic approval with the institution.

CreditBridge should be positioned as an institutional knowledge platform, not just a subject-matching tool: every time a university approves a match, CreditBridge learns. The next student searching for the same subject gets an instant, evidence-backed recommendation.

## 2. Problem

Exchange subject approval is slow, manual, and inconsistent.

Students must search foreign university catalogues, guess which subjects are equivalent, collect outlines, and submit approval forms. University staff then manually compare learning outcomes, topics, prerequisites, credit points, assessment formats, and academic level.

This creates several problems:

- Students struggle to find suitable overseas subjects before deadlines.
- Universities repeatedly assess similar equivalency requests.
- Prior approvals are not always reusable or searchable.
- Exchange planning is harder for students without strong academic guidance.
- Subject matching relies on unstructured PDFs, catalogue pages, and manual judgement.

## 3. Target users

### 3.1 University institutions

Universities use CreditBridge to upload, manage, review, and reuse subject equivalency information.

Institution users need to:

- Upload subject outlines, handbook pages, course catalogues, and historical approval records.
- Maintain a structured subject database.
- Review proposed equivalency matches.
- Approve, reject, or annotate suggested matches.
- Reuse prior approvals for future students.
- Provide students with a safer self-service subject discovery tool.

### 3.2 Exchange students

Students use CreditBridge to find overseas subjects that may match home degree requirements.

Student users need to:

- Select home university subjects they still need to complete and find overseas equivalents.
- Enter completed subjects, degree requirements, and interests to discover suitable overseas subjects.
- Understand why a subject is or is not a strong match.
- Export a clean approval pack for submission to their home university.

## 4. Core value proposition

CreditBridge converts messy subject information into structured, searchable, AI-assisted equivalency recommendations.

It does not replace academic approval. It reduces the time needed to identify, compare, explain, and submit likely subject matches.

Every approval improves the next recommendation by turning review decisions, reviewer notes, and comparison evidence into a reusable equivalency database.

## 5. Hackathon positioning

The strongest prize angle is:

1. **OpenAI / Codex Best use of GPT-5.5**
2. **Convex Best use of Convex**
3. **Adaption Labs**, only if the tooling helps with workflow automation

The demo should not feel like a generic subject search app. The hero moment should be the generated approval pack.

A ranked list looks like search. A structured academic justification with learning-outcome alignment, source-grounded comparison, missing information, and risk flags looks like reasoning.

## 6. MVP scope

The hackathon MVP should demonstrate the full workflow with a narrow but credible dataset.

### 6.1 Institution flow

1. Institution uploads subject outlines or structured CSV data.
2. The system extracts structured fields:
   - subject code
   - subject title
   - university
   - credit points / units
   - level
   - faculty / school
   - description
   - learning outcomes
   - topics covered
   - prerequisites
   - assessment structure
3. The system embeds and indexes subjects for semantic search.
4. Institution can view suggested equivalencies and approve/reject them.

### 6.2 Student flow

Student has two entry modes.

#### Mode A: Known home subject

Student selects a home university subject and finds overseas equivalents.

Example:

> UTS Machine Learning / Pattern Recognition subject

The system returns overseas subjects ranked by likely equivalency, with explanations such as:

- strong overlap in learning outcomes
- similar technical depth
- assessment alignment
- prerequisite alignment
- credit point compatibility
- missing topics or approval risks

#### Mode B: Completed subjects + interests

Student enters:

- completed subjects
- degree area
- intended exchange university
- areas of interest

The system recommends subjects that are:

- academically appropriate
- not duplicates of already completed subjects
- relevant to interests
- likely to fit degree progression
- suitable for credit approval

### 6.3 Output

The platform generates an approval-ready comparison summary:

- selected home subject
- proposed overseas subject
- match score
- learning outcome comparison
- credit / workload comparison
- assessment comparison
- prerequisite notes
- risks / missing information
- suggested justification paragraph

## 7. What to avoid

Do not try to build a complete university-wide system.

Avoid:

- live integrations with every university handbook
- formal enrolment workflows
- complex authentication
- complex role permissions
- full student degree auditing
- legal claims that matches are guaranteed
- overbuilt media or voice features unless directly useful for the demo

The MVP should prove the matching engine, the review workflow, and the approval-pack generation.

## 8. Product structure

### 8.1 Pages

#### Landing page

Purpose: explain the problem and show the two-sided platform.

Sections:

- Problem statement
- Student flow
- University flow
- Demo call-to-action

#### Institution dashboard

Core features:

- upload subject outline files
- view parsed subjects
- inspect extracted fields
- approve suggested equivalencies
- view historical match database

#### Student dashboard

Core features:

- select home university
- select exchange university
- choose search mode
- enter completed subjects / interests
- view ranked recommendations

#### Match detail page

Core features:

- side-by-side subject comparison
- AI explanation
- risk flags
- institutional knowledge from prior approvals
- approval-pack export

#### Approval pack page

Core features:

- comparison table
- learning outcome alignment
- credit / workload comparison
- prerequisite notes
- risk flags
- missing information checklist
- prior approval evidence when a match has been reviewed before
- institution-facing justification paragraph

## 9. Matching logic

Use a hybrid matching approach. The platform should feel like an academic reasoning system, not a search engine.

### 9.1 Structured filters

Filter or penalise based on:

- university
- discipline
- subject level
- credit points / workload
- prerequisites
- delivery availability
- duplicate completed subjects

### 9.2 Semantic similarity

Use OpenAI embeddings, for example `text-embedding-3-large` or the current recommended OpenAI embedding model available during the hackathon.

Create a single embedding string per subject:

```text
title + " " + description + " " + learning_outcomes.join(" ") + " " + topics.join(" ") + " " + prerequisites.join(" ") + " " + assessment_summary
```

Store this as `embedding_text`, generate an embedding vector, then store the vector with the subject record.

Recommended flow:

1. Embed all pre-loaded demo subjects before the live demo.
2. When a student searches for an equivalent subject, embed the selected home subject query.
3. Use vector similarity to retrieve a candidate pool of roughly 20 subjects.
4. Apply structured scoring to that smaller pool.
5. Run GPT-5.5 reasoning only on the top few candidates.

This avoids expensive or slow pairwise LLM comparisons across every subject.

### 9.3 Convex vector strategy

Check the latest Convex documentation during the hackathon for native vector search support.

Preferred path:

- Use Convex native vector search if available and fast to configure.
- Store subject records, match records, review status, and embeddings in Convex.
- Use Convex functions for retrieval and matching jobs.

Fallback path:

- Store embeddings in Convex as arrays of floats.
- Fetch all subjects for the selected host university into the frontend.
- Run in-memory cosine similarity in the frontend or a Convex function.
- This is acceptable for an MVP with fewer than 100 subjects.
- It keeps the Convex story clean because Convex remains the source of truth.

### 9.4 LLM reasoning layer

Use GPT-5.5 to generate:

- match explanation
- mismatch risks
- learning outcome comparison
- approval justification
- missing information checklist

### 9.5 Match score

Recommended scoring model:

```text
Final match score =
  40% learning outcome similarity
+ 20% content/topic similarity
+ 15% assessment similarity
+ 15% level/prerequisite fit
+ 10% credit/workload compatibility
```

For the hackathon, this can be approximate and explainable rather than mathematically perfect.

Implementation sequence:

1. Vector similarity retrieves candidate matches.
2. Structured scoring applies the weighted score.
3. GPT-5.5 generates explanations only for the top candidates.
4. The approval pack turns the best candidate into a structured academic justification.

## 10. Data model

### 10.1 Subject

```json
{
  "id": "string",
  "university": "string",
  "code": "string",
  "title": "string",
  "faculty": "string | null",
  "level": "string | null",
  "credit_points": "number | null",
  "description": "string | null",
  "learning_outcomes": ["string"],
  "topics": ["string"],
  "prerequisites": ["string"],
  "assessments": [
    {
      "name": "string | null",
      "weight": "number | null",
      "type": "string | null"
    }
  ],
  "source_file": "string | null",
  "embedding_text": "string",
  "embedding": ["number"],
  "valid_outline": "boolean",
  "missing_fields": ["string"],
  "extraction_warnings": ["string"]
}
```

### 10.2 Match

```json
{
  "id": "string",
  "home_subject_id": "string",
  "host_subject_id": "string",
  "score": "number",
  "status": "suggested | approved | rejected | needs_review",
  "strengths": ["string"],
  "risks": ["string"],
  "missing_fields": ["string"],
  "explanation": "string",
  "reviewer_notes": "string",
  "evidence": ["string"],
  "approved_at": "string | null",
  "approved_by": "string | null",
  "prior_approval_count": "number"
}
```

### 10.3 Student profile

```json
{
  "id": "string",
  "home_university": "string",
  "host_university": "string",
  "degree": "string",
  "completed_subjects": ["string"],
  "required_subjects": ["string"],
  "interests": ["string"]
}
```

### 10.4 Approval pack

```json
{
  "id": "string",
  "match_id": "string",
  "comparison_table": "object",
  "learning_outcome_alignment": ["string"],
  "assessment_comparison": "string",
  "credit_workload_comparison": "string",
  "prerequisite_notes": "string",
  "risk_flags": ["string"],
  "missing_information": ["string"],
  "justification_paragraph": "string",
  "created_at": "string"
}
```

## 11. Recommended hackathon stack

### Frontend

Use Next.js with a clean dashboard-style UI.

Recommended routes:

- `/`
- `/institution`
- `/institution/upload`
- `/student`
- `/student/search`
- `/matches/[id]`
- `/approval-pack/[id]`

### Backend / database

Use Convex for:

- subject database
- uploaded document metadata
- match records
- student profiles
- institution review state
- optional vector storage / vector search

### AI layer

Use OpenAI GPT-5.5 for:

- subject outline extraction
- match reasoning
- approval-pack generation
- structured JSON outputs

Use OpenAI embeddings for:

- semantic subject search
- similarity ranking
- candidate retrieval before expensive reasoning

### Deployment

Use Vercel for:

- hosting Next.js
- public demo link
- fast iteration

### Development agents

Use Codex and Cursor to spin out parallel implementation tasks.

## 12. Hackathon tool assessment

### 12.1 OpenAI / Codex

Best fit for this idea.

Use for:

- parsing uploaded subject outlines into structured JSON
- generating match explanations
- comparing learning outcomes
- creating approval packs
- coding the app rapidly with Codex agents

Prize fit:

- Strong candidate for Best use of GPT-5.5.
- The product depends on high-quality language reasoning, not superficial chatbot usage.

How to make usage impressive:

- Use structured outputs.
- Show source-grounded comparison.
- Show confidence and risk flags.
- Show human-in-the-loop approval.
- Generate a reusable institutional knowledge asset from prior approvals.

### 12.2 Convex

Very strong fit.

Use for:

- subject database
- uploaded file metadata
- match records
- approval pack records
- student profiles
- institution review state
- real-time updates after upload and matching

How to make usage impressive:

- Use Convex functions for ingestion and matching jobs.
- Store review status and institutional decisions.
- Show real-time progression from upload to parsed subject to generated match.
- Use Convex as the application backbone.

### 12.3 Vercel

Useful for deployment.

Use for:

- hosting the Next.js frontend
- fast demo deployment
- public judge-accessible demo link

### 12.4 Cursor SDK

Useful if the team wants an agentic coding or automation angle.

Recommendation:

- Use Cursor heavily for building.
- Only integrate Cursor SDK into the product if there is a credible use case, such as an internal curriculum-mapping agent.

### 12.5 Adaption Labs

Potentially useful depending on the tooling available.

Possible use cases:

- workflow orchestration
- agent-driven ingestion
- app scaffolding
- automated data processing

Recommendation:

- Inspect early at the hackathon.
- Use only if it meaningfully supports ingestion or matching workflow.

### 12.6 Gemini

Moderate fit.

Possible use cases:

- multimodal parsing of subject-outline PDFs or screenshots
- voice-based student adviser
- demo explainer media

Recommendation:

- Do not prioritise unless spare capacity exists.
- The media and voice tracks are not naturally central to this product.

### 12.7 ElevenLabs

Low-to-moderate fit.

Possible use:

- voice narration for demo
- optional student guidance assistant

Recommendation:

- Do not prioritise unless pursuing a voice demo.

### 12.8 Fal

Low fit.

Possible use:

- visual assets
- generated explainer graphics

Recommendation:

- Not core to the product.

### 12.9 Hyperspell

Unknown without further tool details.

Possible use:

- extracting subject catalogue data
- browser workflow automation

Recommendation:

- Investigate only if it can quickly collect subject outline data.

### 12.10 Daytona

Useful for team development environments.

Use for:

- cloud development environments
- standardised team setup
- fast onboarding

Recommendation:

- Useful for productivity, not core product differentiation.

## 13. Core AI prompts

### 13.1 Subject extraction prompt

Purpose: convert subject outlines into structured JSON.

System prompt addition:

```text
If the input is not a subject outline, return {"valid_outline": false, "reason": "..."}. If fields are missing, set them to null and include them in missing_fields. Never hallucinate values.
```

Expected output:

- valid_outline
- reason, if invalid
- code
- title
- university
- credit points
- level
- description
- learning outcomes
- weekly topics
- prerequisites
- assessment structure
- missing_fields
- warnings for missing data

Robustness requirements:

- Bad uploads must not crash the demo.
- Missing data must be explicitly represented as `null`.
- The model must not invent credit points, prerequisites, assessments, or learning outcomes.
- The UI should show a review warning when important fields are missing.
- Invalid uploads should produce a friendly institution-facing error state.

### 13.2 Subject matching prompt

Purpose: compare one home subject against one host subject.

Expected output:

- match score
- strengths
- risks
- missing information
- learning outcome comparison
- assessment comparison
- recommendation: strong match / possible match / weak match / not recommended

### 13.3 Student recommendation prompt

Purpose: recommend subjects based on completed study and interests.

Expected output:

- recommended host subjects
- reason for recommendation
- duplication risk
- degree relevance
- approval likelihood

### 13.4 Approval-pack prompt

Purpose: generate a concise academic approval summary.

Expected output:

- comparison table
- learning outcome alignment
- assessment comparison
- credit / workload comparison
- prerequisite notes
- risk flags
- missing information checklist
- suggested justification paragraph

## 14. Demo dataset

The demo dataset is critical. Prepare exactly 3 universities with 8 to 12 subjects total.

Too much data makes the demo slow. Too little data makes it look fake.

Pre-load this data so the demo starts instantly. Do not make judges wait for uploads during the main path. Keep upload as a secondary capability to show after the core flow works.

### 14.1 Home university: UTS, 4 subjects

- Machine Learning / Pattern Recognition
- Software Engineering
- Database Systems
- Financial Technology

### 14.2 Host university A: NTU Singapore, 3 subjects

- Pattern Recognition and Deep Learning, strong match
- Image Recognition and Deep Learning, partial match
- Advanced Computer Architecture, weak match for an ML-focused home subject

### 14.3 Host university B: NUS, 3 subjects

- Machine Learning, strong match
- Database Systems, partial or strong match depending on the selected home subject
- Digital Innovation / general business technology subject, poor match for a technical ML subject

Include at least one strong match, one partial match, and one poor match.

This makes the demo more credible because the platform can explain trade-offs instead of always saying everything matches.

## 15. Demo narrative

The demo should be designed around the generated approval pack as the magic moment.

### 15.1 Opening

> Exchange subject approval is painful because students and universities are comparing messy subject outlines manually. We built CreditBridge to turn those outlines into structured academic equivalency recommendations.

### 15.2 Institution demo

1. University has pre-loaded subject outlines.
2. Platform shows extracted structured data.
3. Platform suggests likely equivalencies.
4. Staff can approve, reject, or annotate matches.

Optional secondary demo:

- Upload a new subject outline.
- If the upload is valid, show extraction.
- If the upload is invalid, show the controlled `valid_outline: false` error state.

### 15.3 Student demo

1. Student selects a home subject they need credit for.
2. Platform recommends overseas subjects.
3. Student opens the strongest match detail page.
4. Platform explains why it matches and what risks exist.
5. Student clicks “Generate approval pack”.
6. Platform generates the structured academic justification, comparison table, risk flags, and missing information checklist.

This is the hero moment. It turns the product from subject search into academic workflow automation.

### 15.4 Closing

> CreditBridge is not just matching subjects once. It builds a reusable equivalency database. Every approval improves the next recommendation.

## 16. Build order

### Phase 1: Static prototype

- Build UI with mock data.
- Show complete flow.
- Use hardcoded match examples.
- Include approval-pack page early.

### Phase 2: Convex integration

- Add schema.
- Store subjects and matches.
- Connect dashboards to live data.
- Store review decisions.

### Phase 3: AI extraction

- Upload or paste subject outline.
- Generate structured subject JSON.
- Validate `valid_outline`, `missing_fields`, and null values.
- Store in Convex.

### Phase 4: Embeddings and matching

- Generate embeddings for subjects.
- Retrieve candidate pool.
- Apply structured scoring.
- Generate GPT-5.5 explanations for top candidates only.

### Phase 5: Approval pack

- Generate source-grounded approval pack.
- Show comparison table and risk flags.
- Make this the final demo screen.

### Phase 6: Polish

- Improve UI.
- Add sample data.
- Add demo script.
- Add fallback states.
- Rehearse 3-minute pitch.

## 17. MVP success criteria

The MVP is successful if judges can see:

- a real student problem
- a real university workflow
- AI being used for substantive academic reasoning
- structured extraction from messy academic documents
- ranked subject matches with transparent explanations
- generated approval pack as the hero feature
- human-in-the-loop review
- a clear path to institutional adoption

## Platform data flywheel

CreditBridge should be positioned as an institutional knowledge platform, not a one-off subject search tool.

The core platform loop:

1. Universities upload subject outlines.
2. Students search for overseas equivalents.
3. CreditBridge generates likely matches and approval packs.
4. Academic staff approve, reject, or annotate matches.
5. Each reviewed decision becomes reusable institutional knowledge.
6. Future students receive faster, evidence-backed recommendations.

This creates a data flywheel:

```text
More student searches
→ more approval decisions
→ richer equivalency database
→ faster and more accurate recommendations
→ more institutional trust
→ more student usage

## 18. Risks and mitigations

| Risk | Mitigation |
|---|---|
| AI hallucination | Use source-grounded extraction, null missing fields, show source fields, and never invent values |
| Bad upload crashes demo | Detect invalid outlines with `valid_outline: false` and show a controlled error state |
| False equivalency claims | Say “likely match” and keep institution approval step |
| Messy PDFs | Support paste/manual CSV fallback |
| Convex vector setup takes too long | Store embeddings as float arrays and run cosine similarity in memory for fewer than 100 subjects |
| Too much scope | Focus on 8 to 12 pre-loaded subjects across exactly 3 universities |
| Judges see it as just search | Make approval pack generation the hero feature, not the ranked list |
| Hard to prove accuracy | Include strong, partial, and weak examples with clear explanations |

## 19. Agent workstreams

Use separate agents to build in parallel.

### Agent 1: Frontend shell

Build:

- landing page
- student dashboard
- institution dashboard
- ranked results page
- match detail page
- approval-pack page

Acceptance criteria:

- user can navigate the full demo flow
- UI is clean and demo-ready
- mock data works before backend integration

### Agent 2: Convex schema and backend

Build:

- subject schema
- match schema
- student profile schema
- approval-pack schema
- upload metadata schema
- queries and mutations

Acceptance criteria:

- frontend can create, read, and update subjects and matches
- match status can be changed by institution reviewer
- approval packs can be saved and retrieved

### Agent 3: Subject ingestion

Build:

- upload UI
- paste-text fallback
- subject extraction function using GPT-5.5
- validation for invalid outlines and missing fields

Acceptance criteria:

- valid outline becomes a structured subject record
- invalid upload returns `valid_outline: false`
- missing fields are null and listed in `missing_fields`

### Agent 4: Embeddings and matching engine

Build:

- embedding generation
- vector storage
- candidate retrieval
- fallback in-memory cosine similarity
- structured scoring
- GPT-5.5 reasoning on top candidates

Acceptance criteria:

- selecting one home subject returns ranked host subjects
- each match includes explanation, strengths, risks, and missing information

### Agent 5: Student recommendation flow

Build:

- completed subjects input
- interests input
- host university selector
- recommendation results

Acceptance criteria:

- student receives recommended overseas subjects
- system flags duplicates or weak academic fit

### Agent 6: Approval-pack generation

Build:

- approval-pack generation button
- structured academic comparison
- risk flags
- missing information checklist
- export-ready layout

Acceptance criteria:

- the final output looks like something a student could submit for preliminary credit approval
- this is the strongest screen in the demo

### Agent 7: Demo content and pitch

Build:

- sample subject data
- demo script
- before/after workflow comparison
- judge-facing pitch

Acceptance criteria:

- demo can be completed in under 3 minutes
- approval-pack moment is clear
- tool usage story is clear

## 20. Build prompts for agents

### Frontend agent prompt

```text
Build a Next.js dashboard prototype for CreditBridge, a platform that helps exchange students find overseas subjects likely to receive credit approval. Create pages for landing, institution dashboard, student search, ranked results, match detail, and approval pack. Use mock data first. Prioritise a polished hackathon demo UI over full functionality.
```

### Backend agent prompt

```text
Create a Convex backend for CreditBridge. Define schemas for subjects, matches, student profiles, uploaded files, institution reviews, and approval packs. Add queries and mutations for creating subjects, listing subjects by university, creating matches, updating match review status, saving approval packs, and retrieving match detail records.
```

### AI ingestion agent prompt

```text
Create a subject outline ingestion function. Given raw text from a university subject outline, call GPT-5.5 and extract structured JSON with valid_outline, reason, subject code, title, university, credit points, level, description, learning outcomes, topics, prerequisites, assessments, missing_fields, and extraction_warnings.

If the input is not a subject outline, return {"valid_outline": false, "reason": "..."}. If fields are missing, set them to null and include them in missing_fields. Never hallucinate values. Validate the JSON before saving.
```

### Matching agent prompt

```text
Create a subject equivalency matching engine. Given one home subject and a list of possible host subjects, rank the host subjects using semantic similarity, structured metadata compatibility, and GPT-5.5 reasoning.

Use OpenAI embeddings over title, description, learning outcomes, topics, prerequisites, and assessment summary. Retrieve a candidate pool first, then run structured scoring and GPT-5.5 reasoning only on the top candidates. Return a score, strengths, risks, missing information, and a recommendation category.
```

### Approval-pack agent prompt

```text
Create the approval-pack generation feature for CreditBridge. Given a selected home subject, selected host subject, extracted subject fields, match score, strengths, risks, and missing fields, generate a structured academic approval document.

The document should include a comparison table, learning outcome alignment, assessment comparison, credit/workload comparison, prerequisite notes, risk flags, missing information checklist, and a concise justification paragraph. Make this the hero moment of the demo.
```

### Demo agent prompt

```text
Create a 3-minute hackathon demo script for CreditBridge. The script should show the current painful exchange approval process, the institution subject data flow, the student search flow, the match explanation page, and the approval-pack output. The approval-pack generation should be the magic moment.
```

## 21. Suggested names

Recommended:

- CreditBridge

Alternatives:

- CourseMatch Exchange
- EquivAI
- ExchangePath
- Subject Passport
- Credit Compass
- AtlasMatch

## 22. Final MVP statement

CreditBridge helps exchange students and universities turn messy subject outlines into clear, explainable credit-transfer recommendations. Universities upload subject data, students search for overseas equivalents, and GPT-5.5 generates structured comparisons, risk flags, and approval-ready summaries while keeping final academic approval with the institution.
