"use client";

import type { Locale } from "@/lib/i18n/dict";

type Props = {
  locale: Locale;
  onChange: (locale: Locale) => void;
};

export function LanguageToggle({ locale, onChange }: Props) {
  return (
    <div className="flex items-center gap-3 smcp text-mute">
      {(["es", "en"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-3">
          {i > 0 && <span className="text-rule">/</span>}
          <button
            type="button"
            onClick={() => onChange(l)}
            data-active={locale === l}
            className={
              "uline transition " +
              (locale === l ? "text-ink" : "hover:text-ink-soft")
            }
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}
