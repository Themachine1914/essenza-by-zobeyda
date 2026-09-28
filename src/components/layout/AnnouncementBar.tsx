import { useI18n } from "../../i18n/I18nProvider";

export function AnnouncementBar() {
  const { t } = useI18n();
  return (
    <div className="bg-blush py-2 text-center text-xs font-medium tracking-wide text-rose-dark">
      {t.announce}
    </div>
  );
}
