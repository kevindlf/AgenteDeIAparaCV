import { generateText } from "ai";
import { z } from "zod";
import { model } from "@/lib/ai/gateway";
import { tailorSystemPrompt, tailorUserPrompt } from "@/lib/ai/prompts";
import type { Locale } from "@/lib/i18n/dict";

export const runtime = "nodejs";
export const maxDuration = 60;

const bodySchema = z.object({
  locale: z.enum(["es", "en"]).default("es"),
  cv: z.string().min(1),
  jd: z.string().min(1),
});

export async function POST(req: Request) {
  let parsed: z.infer<typeof bodySchema>;
  try {
    parsed = bodySchema.parse(await req.json());
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const locale: Locale = parsed.locale;

  try {
    const result = await generateText({
      model,
      system: tailorSystemPrompt(locale),
      prompt: tailorUserPrompt({ cv: parsed.cv, jd: parsed.jd, locale }),
      temperature: 0.4,
    });
    return Response.json({ cv: result.text });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("[tailor] generateText error:", message);
    return Response.json({ error: message }, { status: 502 });
  }
}