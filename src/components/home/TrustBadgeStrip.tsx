const BADGES = [
  { label: "Handmade" },
  { label: "Natural · Artisan" },
  { label: "Made with love" },
  { label: "Small-batch" },
];

export function TrustBadgeStrip() {
  return (
    <section className="border-y border-ink/10 bg-ivory-dim">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-6 py-8 text-center sm:grid-cols-4 lg:px-10">
        {BADGES.map((badge) => (
          <div key={badge.label} className="flex flex-col items-center gap-2 px-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
            <p className="text-xs font-medium uppercase tracking-wider text-ink-soft">
              {badge.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
