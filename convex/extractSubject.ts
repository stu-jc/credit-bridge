import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import { extractSubjectOutline } from "../lib/ai/openai-placeholders";
import { parseExtraction } from "../lib/ai/parse-extraction";

type ExtractResult =
  | { status: "valid"; subjectId: Id<"subjects"> }
  | { status: "invalid"; reason: string }
  | { status: "failed"; reason: string };

export const extract = action({
  args: {
    uploadId: v.id("uploadedFiles"),
    rawText: v.string()
  },
  handler: async (ctx, { uploadId, rawText }): Promise<ExtractResult> => {
    try {
      const raw = await extractSubjectOutline(rawText);
      const parsed = parseExtraction(raw);

      if (!parsed.valid) {
        await ctx.runMutation(api.uploads.markInvalid, {
          id: uploadId,
          reason: parsed.reason
        });
        return { status: "invalid", reason: parsed.reason };
      }

      const subjectId: Id<"subjects"> = await ctx.runMutation(api.subjects.create, parsed.subject);

      try {
        await ctx.runAction(api.generateEmbedding.generateForSubject, { subjectId });
      } catch {
        // Embedding failure shouldn't fail extraction; subject is still saved and can be re-embedded later.
      }

      await ctx.runMutation(api.uploads.markParsed, {
        id: uploadId,
        subject_id: subjectId
      });

      return { status: "valid", subjectId };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Extraction failed.";
      await ctx.runMutation(api.uploads.markInvalid, {
        id: uploadId,
        reason: `Extraction error: ${message}`
      });
      return { status: "failed", reason: message };
    }
  }
});
