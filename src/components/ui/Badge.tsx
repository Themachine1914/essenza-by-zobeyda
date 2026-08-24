import type { ReactNode } from "react";

type Tone = "gold" | "mauve" | "wine" | "noir";

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

const toneClasses: Record<Tone, string> = {
  gold: "bg-gold/10 text-gold border-gold/30",
  mauve: "bg-mauve/10 text-mauve border-mauve/30",
  wine: "bg-wine/10 text-wine border-wine/30",
  noir: "bg-noir text-ivory border-noir",
};

export function Badge({ children, tone = "gold", className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-wider",
        toneClasses[tone],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
