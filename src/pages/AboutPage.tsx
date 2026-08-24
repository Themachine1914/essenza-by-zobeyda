import { brand } from "../data/brand";
import { Flourish } from "../components/ui/Flourish";

export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10">
      <p className="text-[10px] uppercase tracking-[0.22em] text-gold">About</p>
      <Flourish className="mt-3" />
      <h1 className="mt-3 font-display text-4xl">{brand.name}</h1>
      <p className="mt-2 font-script text-xl italic text-ink-soft">{brand.founder.role}</p>
      <div className="mt-8 space-y-5 text-base leading-relaxed text-ink">
        {brand.story.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-8 font-script text-xl italic">{brand.storySignOff}</p>
    </div>
  );
}
