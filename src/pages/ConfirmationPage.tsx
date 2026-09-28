import { Link, useParams } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { interpolate } from "../i18n/messages";
import { useI18n } from "../i18n/I18nProvider";

export function ConfirmationPage() {
  const { orderId } = useParams();
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold">{t.confirm.thanks}</p>
      <h1 className="mt-3 font-display text-4xl">{t.confirm.title}</h1>
      <p className="mt-4 text-ink-soft">{interpolate(t.confirm.body, { id: orderId ?? "" })}</p>
      <Button to="/shop" className="mt-8">
        {t.confirm.continue}
      </Button>
      <p className="mt-6 text-sm">
        <Link to="/" className="text-ink-soft hover:text-rose">
          {t.confirm.home}
        </Link>
      </p>
    </div>
  );
}
