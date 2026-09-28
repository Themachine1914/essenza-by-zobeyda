import { useI18n } from "../../i18n/I18nProvider";

const icons = [
  // hand
  "M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-1.5v-2a1.5 1.5 0 0 1 3 0V12m0-1a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3.3 15a1.5 1.5 0 0 1 2.4-1.8L8 15.5",
  // leaf
  "M5 19c0-8 5-13 14-14-1 9-6 14-14 14Zm0 0 7-7",
  // heart
  "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z",
  // gift
  "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-1.5-3-5-3-5-1s3 1 5 1Zm0 0c1.5-3 5-3 5-1s-3 1-5 1Z",
];

export function TrustBadgeStrip() {
  const { t } = useI18n();
  const badges = [t.badges.handmade, t.badges.natural, t.badges.love, t.badges.smallBatch];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
      <div className="grid grid-cols-2 gap-3 rounded-3xl bg-white p-4 shadow-[var(--shadow-soft)] ring-1 ring-rose/10 sm:grid-cols-4 sm:p-6">
        {badges.map((badge, index) => (
          <div key={badge} className="flex items-center gap-3 px-1 sm:justify-center">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blush text-rose">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d={icons[index]} />
              </svg>
            </span>
            <p className="text-sm font-medium text-ink">{badge}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
