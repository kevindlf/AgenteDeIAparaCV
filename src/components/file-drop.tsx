"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/dict";
import { dict } from "@/lib/i18n/dict";

const ALLOWED = new Set([
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);
const MAX_BYTES = 10 * 1024 * 1024;
const MAX_FILES = 5;

type Props = {
  locale: Locale;
  onExtracted: (cv: string) => void;
  hasExistingText: boolean;
};

export function FileDrop({ locale, onExtracted, hasExistingText }: Props) {
  const t = dict[locale].upload;
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [fileNames, setFileNames] = useState<string[]>([]);

  const validate = (files: File[]): string | null => {
    if (files.length === 0) return null;
    if (files.length > MAX_FILES) return `${t.unsupported} (max ${MAX_FILES})`;
    for (const f of files) {
      if (!ALLOWED.has(f.type)) return t.unsupported;
      if (f.size > MAX_BYTES) return t.tooLarge;
    }
    return null;
  };

  const upload = async (files: File[]) => {
    setError(null);
    setSuccess(false);
    const validation = validate(files);
    if (validation) {
      setError(validation);
      return;
    }
    if (hasExistingText && !window.confirm(t.replaceWarning)) return;

    setBusy(true);
    setFileNames(files.map((f) => f.name));
    try {
      const fd = new FormData();
      fd.append("locale", locale);
      for (const f of files) fd.append("files", f);

      const res = await fetch("/api/extract-cv", { method: "POST", body: fd });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "extract_failed");
      }
      const data = (await res.json()) as { cv: string };
      onExtracted(data.cv);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : t.failed);
    } finally {
      setBusy(false);
    }
  };

  const onPick = () => inputRef.current?.click();

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    void upload(files);
    e.target.value = "";
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    void upload(files);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={onDrop}
      className={
        "relative border border-dashed transition px-6 py-7 " +
        (dragOver
          ? "border-accent bg-accent-soft"
          : "border-rule bg-paper-soft hover:border-ink-soft")
      }
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="smcp text-mute">— {t.title}</p>
          <p
            className="font-display text-2xl sm:text-3xl italic text-ink leading-tight"
            style={{ fontVariationSettings: '"opsz" 144, "SOFT" 60, "WONK" 1' }}
          >
            {locale === "es" ? "Soltá un PDF, foto o captura." : "Drop a PDF, photo, or capture."}
          </p>
          <p className="smcp text-mute-soft pt-1">{t.hint}</p>
        </div>
        <button
          type="button"
          onClick={onPick}
          disabled={busy}
          className="self-start sm:self-center group inline-flex items-center gap-2 border border-ink px-4 py-2 smcp text-ink hover:bg-ink hover:text-paper transition disabled:opacity-50"
        >
          <span>{busy ? t.processing : t.browse}</span>
          <span className="transition-transform group-hover:translate-x-0.5">↗</span>
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,image/png,image/jpeg,image/webp,image/gif"
        multiple
        onChange={onChange}
        className="hidden"
      />

      {(busy || fileNames.length > 0 || error || success) && (
        <div className="mt-5 border-t border-rule pt-4 space-y-1.5 font-mono text-[11px] uppercase tracking-wider">
          {fileNames.length > 0 && (
            <p className="text-mute">{fileNames.map((n, i) => `${i + 1}. ${n}`).join("  ·  ")}</p>
          )}
          {busy && (
            <p className="text-ink">
              <span>{t.processing}</span>
              <span className="typeset-dot" />
              <span className="typeset-dot" />
              <span className="typeset-dot" />
            </p>
          )}
          {success && !busy && <p className="text-accent">✓ {t.success}</p>}
          {error && <p className="text-accent normal-case tracking-normal">{error}</p>}
        </div>
      )}
    </div>
  );
}
