import { useI18n } from "../../i18n/I18nProvider";
import type { Locale } from "../../i18n/messages";

export function LanguageSwitch() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex h-10 shrink-0 items-center gap-1 text-[11px] font-medium tracking-[0.14em] uppercase"
    >
      <LangButton active={locale === "en"} onClick={() => setLocale("en")} locale="en">
        EN
      </LangButton>
      <span aria-hidden="true" className="text-ink/25">
        /
      </span>
      <LangButton active={locale === "es"} onClick={() => setLocale("es")} locale="es">
        ES
      </LangButton>
    </div>
  );
}

function LangButton({
  active,
  onClick,
  locale,
  children,
}: {
  active: boolean;
  onClick: () => void;
  locale: Locale;
  children: string;
}) {
  const { t } = useI18n();
  return (
    <button
      type="button"
      lang={locale}
      aria-pressed={active}
      aria-label={locale === "en" ? t.nav.english : t.nav.spanish}
      onClick={onClick}
      className={[
        "rounded-sm px-1 py-0.5 transition-colors",
        active ? "text-rose" : "text-ink-soft hover:text-rose",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
