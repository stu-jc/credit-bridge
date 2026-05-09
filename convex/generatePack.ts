import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import { generateApprovalPack, hasOpenAIKey, MISSING_OPENAI_KEY_MESSAGE } from "../lib/ai/openai-placeholders";
import { parseApprovalPack } from "../lib/ai/parse-approval-pack";

type GenerateResult = { packId: Id<"approvalPacks"> };

export const generate = action({
  args: { matchId: v.id("matches") },
  handler: async (ctx, { matchId }): Promise<GenerateResult> => {
    if (!hasOpenAIKey()) {
      throw new Error(MISSING_OPENAI_KEY_MESSAGE);
    }

    const match = await ctx.runQuery(api.matches.get, { id: matchId });
    if (!match) {
      throw new Error("Match not found.");
    }

    const home = await ctx.runQuery(api.subjects.get, { id: match.home_subject_id });
    const host = await ctx.runQuery(api.subjects.get, { id: match.host_subject_id });
    if (!home || !host) {
      throw new Error("Home or host subject not found.");
    }

    const raw = await generateApprovalPack(home as never, host as never, match as never);
    const parsed = parseApprovalPack(raw);

    const packId: Id<"approvalPacks"> = await ctx.runMutation(api.approvalPacks.save, {
      match_id: matchId,
      comparison_table: parsed.comparison_table,
      learning_outcome_alignment: parsed.learning_outcome_alignment,
      assessment_comparison: parsed.assessment_comparison,
      credit_workload_comparison: parsed.credit_workload_comparison,
      prerequisite_notes: parsed.prerequisite_notes,
      risk_flags: parsed.risk_flags,
      missing_information: parsed.missing_information,
      justification_paragraph: parsed.justification_paragraph,
      created_at: new Date().toISOString().slice(0, 10)
    });

    return { packId };
  }
});
