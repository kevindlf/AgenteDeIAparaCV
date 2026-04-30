import { generateText, type ModelMessage } from "ai";
import { z } from "zod";
import { model } from "@/lib/ai/gateway";
import { extractCvSystemPrompt, extractCvUserText } from "@/lib/ai/prompts";
import type { Locale } from "@/lib/i18n/dict";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_BYTES_PER_FILE = 10 * 1024 * 1024;
const MAX_FILES = 5;
const ALLOWED_MIME = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);

const localeSchema = z.enum(["es", "en"]);

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ error: "Invalid multipart body" }, { status: 400 });
  }

  const localeRaw = form.get("locale");
  const localeResult = localeSchema.safeParse(localeRaw ?? "es");
  const locale: Locale = localeResult.success ? localeResult.data : "es";

  const files = form.getAll("files").filter((v): v is File => v instanceof File);

  if (files.length === 0) {
    return Response.json({ error: "No files received" }, { status: 400 });
  }
  if (files.length > MAX_FILES) {
    return Response.json({ error: `Too many files (max ${MAX_FILES})` }, { status: 400 });
  }

  for (const file of files) {
    if (!ALLOWED_MIME.has(file.type)) {
      return Response.json(
        { error: `Unsupported file type: ${file.type || file.name}` },
        { status: 400 },
      );
    }
    if (file.size > MAX_BYTES_PER_FILE) {
      return Response.json(
        { error: `File too large: ${file.name} (max 10MB)` },
        { status: 400 },
      );
    }
  }

  const fileParts = await Promise.all(
    files.map(async (file) => ({
      type: "file" as const,
      mediaType: file.type,
      data: new Uint8Array(await file.arrayBuffer()),
      filename: file.name,
    })),
  );

  const messages: ModelMessage[] = [
    {
      role: "user",
      content: [{ type: "text", text: extractCvUserText(locale) }, ...fileParts],
    },
  ];

  try {
    const result = await generateText({
      model,
      system: extractCvSystemPrompt(locale),
      messages,
      temperature: 0.1,
    });
    return Response.json({ cv: result.text });
  } catch (err) {
    const message = err instanceof Error ? err.message : "extraction_failed";
    return Response.json({ error: message }, { status: 500 });
  }
}