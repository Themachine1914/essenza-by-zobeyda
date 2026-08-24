type Tone = "gold" | "mauve" | "ivory";

interface WaxDividerProps {
  tone?: Tone;
  flip?: boolean;
  className?: string;
}

const toneColors: Record<Tone, string> = {
  gold: "#AD8636",
  mauve: "#B97D8A",
  ivory: "#EFE7D6",
};

export function WaxDivider({ tone = "gold", flip = false, className = "" }: WaxDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={["relative h-10 w-full overflow-hidden", className].join(" ")}
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className={["h-full w-full", flip ? "-scale-y-100" : ""].join(" ")}
      >
        <path
          d="M0,6 C60,2 120,18 190,14 C260,10 300,26 370,22 C440,18 480,4 560,8
             C640,12 680,30 760,26 C840,22 880,6 960,10
             C1040,14 1080,24 1140,18 C1170,15 1190,10 1200,8
             L1200,0 L0,0 Z"
          fill={toneColors[tone]}
          opacity="0.16"
        />
        <path
          d="M0,10 C80,4 140,22 210,16 C280,10 320,24 400,20
             C480,16 520,2 600,8 C680,14 720,28 800,22
             C880,16 920,4 1000,10 C1060,14 1120,20 1200,12"
          fill="none"
          stroke={toneColors[tone]}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
