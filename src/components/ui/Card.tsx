import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ children, className = "", ...rest }: CardProps) {
  return (
    <div
      className={[
        "rounded-2xl border border-ink/10 bg-white/60 shadow-plate backdrop-blur-sm",
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}
