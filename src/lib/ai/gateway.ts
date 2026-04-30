import { openai } from "@ai-sdk/openai";

const DEFAULT_MODEL = process.env.AI_MODEL ?? "gpt-4o-mini";

export const model = openai(DEFAULT_MODEL);
export const modelId = DEFAULT_MODEL;