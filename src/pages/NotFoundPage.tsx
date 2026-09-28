import { Button } from "../components/ui/Button";
import { useI18n } from "../i18n/I18nProvider";

export function NotFoundPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="font-display text-4xl">{t.notFound.title}</h1>
      <p className="mt-3 text-ink-soft">{t.notFound.body}</p>
      <Button to="/" className="mt-8">
        {t.notFound.home}
      </Button>
    </div>
  );
}
