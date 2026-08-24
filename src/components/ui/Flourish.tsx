export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 16"
      className={["flourish h-3 w-16", className].join(" ")}
      fill="none"
    >
      <path
        d="M2 8 H30 M50 8 H78 M40 2.5 C36 8 36 8 40 13.5 C44 8 44 8 40 2.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="40" cy="8" r="1.4" fill="currentColor" />
    </svg>
  );
}
