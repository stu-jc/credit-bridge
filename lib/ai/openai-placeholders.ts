import OpenAI from "openai";
import type { Match, Subject } from "../types";
import {
  buildApprovalPackPrompt,
  buildSubjectExtractionPrompt,
  buildSubjectMatchingPrompt,
  subjectExtractionSystemPrompt
} from "./prompts";

const EXTRACTION_MODEL = "gpt-4o";
const REASONING_MODEL = "gpt-4o";

export function createOpenAIClient(apiKey = process.env.OPENAI_API_KEY) {
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is required for live AI calls.");
  }

  return new OpenAI({ apiKey });
}

async function completeJson({
  model,
  systemPrompt,
  userPrompt
}: {
  model: string;
  systemPrompt?: string;
  userPrompt: string;
}): Promise<unknown> {
  const client = createOpenAIClient();
  const messages: { role: "system" | "user"; content: string }[] = [];
  if (systemPrompt) {
    messages.push({ role: "system", content: systemPrompt });
  }
  messages.push({ role: "user", content: userPrompt });

  const completion = await client.chat.completions.create({
    model,
    messages,
    response_format: { type: "json_object" }
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("OpenAI returned empty content.");
  }

  try {
    return JSON.parse(content);
  } catch (err) {
    throw new Error(`OpenAI returned invalid JSON: ${(err as Error).message}`);
  }
}

export function extractSubjectOutline(rawOutlineText: string): Promise<unknown> {
  return completeJson({
    model: EXTRACTION_MODEL,
    systemPrompt: subjectExtractionSystemPrompt,
    userPrompt: buildSubjectExtractionPrompt(rawOutlineText)
  });
}

export function reasonAboutMatch(home: Subject, host: Subject): Promise<unknown> {
  return completeJson({
    model: REASONING_MODEL,
    userPrompt: buildSubjectMatchingPrompt(home, host)
  });
}

export function generateApprovalPack(home: Subject, host: Subject, match: Match): Promise<unknown> {
  return completeJson({
    model: REASONING_MODEL,
    userPrompt: buildApprovalPackPrompt(home, host, match)
  });
}
