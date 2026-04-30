"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/dict";
import { dict } from "@/lib/i18n/dict";
import { FileDrop } from "./file-drop";

type Props = {
  locale: Locale;
};

export function CVTailor({ locale }: Props) {
  const t = dict[locale];
  const [cv, setCv] = useState("");
  const [jd, setJd] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const onGenerate = async () => {
    setErrorMsg(null);
    setCopied(false);
    if (!cv.trim() || !jd.trim()) {
      setErrorMsg(t.errors.missingInputs);
      return;
    }

    setIsLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/tailor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, cv, jd }),
      });

      const data = (await res.json().catch(() => null)) as
        | { cv?: string; error?: string }
        | null;

      if (!res.ok) {
        setErrorMsg(data?.error ?? `${res.status} ${res.statusText}`);
        return;
      }
      if (!data?.cv) {
        setErrorMsg(t.errors.generic);
        return;
      }
      setOutput(data.cv);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.errors.generic);
    } finally {
      setIsLoading(false);
    }
  };

  const onCopy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const onClear = () => {
    setCv("");
    setJd("");
    setOutput("");
    setErrorMsg(null);
  };

  return (
    <section className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col gap-9">
        <FileDrop
          locale={locale}
          hasExistingText={cv.trim().length > 0}
          onExtracted={(extracted) => setCv(extracted)}
        />

        <Field
          label={t.sections.cv}
          value={cv}
          onChange={setCv}
          placeholder={t.cv.placeholder}
          rows={10}
        />

        <Field
          label={t.sections.jd}
          value={jd}
          onChange={setJd}
          placeholder={t.jd.placeholder}
          rows={10}
        />

        <div className="flex flex-col gap-4">
          <p className="smcp text-mute">{t.sections.action}</p>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={onGenerate}
              disabled={isLoading}
              className="group relative inline-flex items-baseline gap-3 bg-ink px-6 py-4 text-paper transition hover:bg-accent disabled:opacity-50"
            >
              <span className="smcp text-paper-deep">{t.cta.kicker}</span>
              <span
                className="font-display italic text-2xl"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 80, "WONK" 1' }}
              >
                {isLoading ? t.actions.generating : t.actions.generate}
              </span>
              <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
            </button>
            <button
              type="button"
              onClick={onClear}
              disabled={isLoading}
              className="uline smcp text-mute hover:text-ink disabled:opacity-50"
            >
              {t.actions.clear}
            </button>
          </div>
          {errorMsg && (
            <div className="mt-2 border border-accent bg-accent-soft p-4">
              <p className="smcp text-accent mb-1">— STOP PRESS</p>
              <p className="font-mono text-[12px] leading-5 text-accent-deep">{errorMsg}</p>
            </div>
          )}
        </div>
      </div>

      {/* Right column: manuscript */}
      <div className="flex flex-col gap-3 lg:sticky lg:top-6 lg:self-start">
        <div className="flex items-baseline justify-between">
          <p className="smcp text-mute">
            {t.output.heading} <span className="text-rule">·</span> {t.output.ref}
          </p>
          {output && !isLoading && (
            <button
              type="button"
              onClick={onCopy}
              className="uline smcp text-mute hover:text-ink"
            >
              {copied ? t.actions.copied : t.actions.copy}
            </button>
          )}
        </div>

        <article className="printpage min-h-[34rem] p-7 sm:p-10 transition">
          {isLoading && !output && (
            <div className="space-y-4 reveal-fade">
              <p className="smcp text-mute">{t.output.typesetting}</p>
              <p
                className="font-display italic text-3xl leading-tight text-ink-soft caret"
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1' }}
              >
                {locale === "es"
                  ? "Componiendo el manuscrito"
                  : "Setting type for the manuscript"}
              </p>
              <div className="space-y-3 pt-4">
                <Skeleton w="92%" />
                <Skeleton w="78%" />
                <Skeleton w="84%" />
                <Skeleton w="65%" />
              </div>
            </div>
          )}

          {!isLoading && !output && (
            <p
              className="font-display italic text-2xl text-mute leading-snug"
              style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1' }}
            >
              — {t.output.empty}
            </p>
          )}

          {output && (
            <pre className="reveal-fade whitespace-pre-wrap break-words font-body text-[14.5px] leading-7 text-ink">
              {output}
            </pre>
          )}
        </article>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  rows,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  rows: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="smcp text-mute">{label}</p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="field"
      />
    </div>
  );
}

function Skeleton({ w }: { w: string }) {
  return (
    <div
      className="h-3 bg-paper-deep rounded-sm animate-pulse"
      style={{ width: w }}
      aria-hidden
    />
  );
}
