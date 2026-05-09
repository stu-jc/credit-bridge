import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { v } from "convex/values";
import type { Id } from "./_generated/dataModel";
import { createOpenAIClient } from "../lib/ai/openai-placeholders";

const EMBEDDING_MODEL = "text-embedding-3-small";

async function embedText(text: string): Promise<number[]> {
  const client = createOpenAIClient();
  const response = await client.embeddings.create({
    model: EMBEDDING_MODEL,
    input: text
  });
  const vector = response.data[0]?.embedding;
  if (!vector) {
    throw new Error("OpenAI returned no embedding vector.");
  }
  return vector;
}

export const generateForSubject = action({
  args: { subjectId: v.id("subjects") },
  handler: async (ctx, { subjectId }): Promise<{ ok: true } | { ok: false; reason: string }> => {
    const subject = await ctx.runQuery(api.subjects.get, { id: subjectId });
    if (!subject) {
      return { ok: false, reason: "Subject not found." };
    }
    if (!subject.embedding_text || subject.embedding_text.trim().length === 0) {
      return { ok: false, reason: "Subject has no embedding_text." };
    }

    const vector = await embedText(subject.embedding_text);
    await ctx.runMutation(api.subjects.setEmbedding, {
      id: subjectId,
      embedding: vector
    });
    return { ok: true };
  }
});

export const generateMissing = action({
  args: {},
  handler: async (
    ctx
  ): Promise<{ updated: number; skipped: number; failed: { id: Id<"subjects">; reason: string }[] }> => {
    const missing = await ctx.runQuery(api.subjects.listMissingEmbedding, {});
    let updated = 0;
    let skipped = 0;
    const failed: { id: Id<"subjects">; reason: string }[] = [];

    for (const subject of missing) {
      if (!subject.embedding_text || subject.embedding_text.trim().length === 0) {
        skipped += 1;
        continue;
      }
      try {
        const vector = await embedText(subject.embedding_text);
        await ctx.runMutation(api.subjects.setEmbedding, {
          id: subject._id,
          embedding: vector
        });
        updated += 1;
      } catch (err) {
        failed.push({
          id: subject._id,
          reason: err instanceof Error ? err.message : "embedding failed"
        });
      }
    }

    return { updated, skipped, failed };
  }
});
