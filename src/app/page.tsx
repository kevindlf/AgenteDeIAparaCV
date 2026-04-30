"use client";

import { useState } from "react";
import { CVTailor } from "@/components/cv-tailor";
import { LanguageToggle } from "@/components/language-toggle";
import { useLocale } from "@/lib/i18n/use-locale";
import type { Locale } from "@/lib/i18n/dict";
import { dict } from "@/lib/i18n/dict";

type Tab = "tailor" | "coverLetter" | "interview";

export default function Home() {
  const { locale, setLocale, hydrated } = useLocale();
  const renderLocale: Locale = hydrated ? locale : "es";
  const t = dict[renderLocale];
  const [tab, setTab] = useState<Tab>("tailor");

  return (
    <div className="mx-auto flex w-full max-w-[1180px] flex-col px-6 sm:px-10 lg:px-14">
      <header className="pt-10 sm:pt-14">
        <div
          className="flex flex-wrap items-center justify-between gap-4 reveal"
          style={{ animationDelay: "0ms" }}
        >
          <p className="smcp text-mute">
            <span className="text-ink">{t.masthead.issue}</span>
            <span className="mx-2 text-rule">·</span>
            <span>{t.masthead.year}</span>
            <span className="mx-2 text-rule">·</span>
            <span>{t.masthead.established}</span>
          </p>
          {hydrated && <LanguageToggle locale={locale} onChange={setLocale} />}
        </div>

        <div
          className="mt-12 sm:mt-16 reveal"
          style={{ animationDelay: "120ms" }}
        >
          <p className="smcp text-accent">— {t.masthead.kicker}</p>
        </div>

        <h1
          className="display mt-3 text-[18vw] leading-[0.82] sm:text-[148px] lg:text-[176px] reveal"
          style={{ animationDelay: "200ms" }}
        >
          <span className="display-soft">{t.masthead.title1}</span>
          <span className="text-accent display-italic">/</span>
          <span className="block sm:inline">{t.masthead.title2}</span>
        </h1>

        <p
          className="mt-6 max-w-2xl font-display italic text-xl sm:text-2xl text-ink-soft leading-snug reveal"
          style={{ animationDelay: "320ms" }}
        >
          {t.masthead.tagline}
        </p>

        <div
          className="mt-10 h-px w-full bg-rule reveal-fade"
          style={{ animationDelay: "420ms" }}
        />
      </header>

      <nav
        className="mt-6 flex flex-col gap-2 reveal-fade"
        style={{ animationDelay: "520ms" }}
        aria-label="Sections"
      >
        {(
          [
            { key: "tailor", label: t.tabs.tailor, status: "active", chapter: t.chapters.tailor },
            {
              key: "coverLetter",
              label: t.tabs.coverLetter,
              status: "soon",
              chapter: t.chapters.coverLetter,
            },
            {
              key: "interview",
              label: t.tabs.interview,
              status: "soon",
              chapter: t.chapters.interview,
            },
          ] as const
        ).map((item) => {
          const isActive = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className="group flex w-full items-baseline gap-3 py-2 text-left transition"
            >
              <span className="font-mono text-xs text-mute w-8 shrink-0 tracking-widest">
                {item.chapter}.
              </span>
              <span
                className={
                  "font-display text-2xl sm:text-3xl tracking-tight transition " +
                  (isActive
                    ? "text-ink italic"
                    : "text-ink-soft group-hover:text-ink")
                }
                style={{ fontVariationSettings: '"opsz" 144, "SOFT" 30, "WONK" 1' }}
              >
                {item.label}
              </span>
              <span className="leader" />
              <span className="smcp text-mute shrink-0">
                {item.status === "soon" ? t.soon : "—"}
              </span>
              <span
                className={
                  "smcp shrink-0 transition " +
                  (isActive ? "text-accent" : "text-mute opacity-0 group-hover:opacity-60")
                }
              >
                ▸
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-10 mb-6 h-px w-full bg-rule" />

      <main className="pb-20 reveal-fade" style={{ animationDelay: "680ms" }}>
        {tab === "tailor" && <CVTailor locale={renderLocale} />}
        {tab === "coverLetter" && <ComingSoon locale={renderLocale} which="coverLetter" />}
        {tab === "interview" && <ComingSoon locale={renderLocale} which="interview" />}
      </main>

      <footer className="border-t border-rule py-8 smcp text-mute flex flex-wrap items-center justify-between gap-3">
        <span>{t.masthead.kicker}</span>
        <span>{t.masthead.year}</span>
      </footer>
    </div>
  );
}

function ComingSoon({ locale, which }: { locale: Locale; which: "coverLetter" | "interview" }) {
  const t = dict[locale];
  const title = which === "coverLetter" ? t.tabs.coverLetter : t.tabs.interview;
  const ref = which === "coverLetter" ? "Nº 0002" : "Nº 0003";
  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_2fr] py-10">
      <aside className="space-y-3">
        <p className="smcp text-mute">{ref}</p>
        <h2
          className="font-display text-5xl italic"
          style={{ fontVariationSettings: '"opsz" 144, "SOFT" 60, "WONK" 1' }}
        >
          {title}
        </h2>
      </aside>
      <div className="printpage p-10">
        <p className="smcp text-accent">{t.soon.toUpperCase()}</p>
        <p className="mt-4 font-display text-3xl italic text-ink-soft leading-snug">
          {locale === "es"
            ? "Este capítulo se está componiendo. Volvé pronto."
            : "This chapter is being typeset. Check back soon."}
        </p>
      </div>
    </section>
  );
}
