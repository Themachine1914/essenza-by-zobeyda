import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonProps =
  | (CommonProps & { to: string; onClick?: () => void })
  | (CommonProps &
      Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
        to?: undefined;
      });

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-rose text-white hover:bg-rose-dark shadow-[0_10px_28px_-12px_rgb(176,74,104,0.6)]",
  secondary:
    "bg-white/70 text-ink border border-rose/25 hover:border-rose hover:text-rose",
  ghost: "bg-transparent text-ink-soft hover:text-rose",
};

function Flame() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 16"
      className="flame-tip h-3.5 w-3.5"
      fill="none"
    >
      <path
        d="M6 0C6 4 2 5.5 2 9.5a4 4 0 0 0 8 0C10 6.5 8 5.5 8 3.5c0 2-1.2 2.7-1.2 4.5A1.4 1.4 0 1 1 5 8.6C5 6.2 6 5.2 6 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  to,
  ...rest
}: ButtonProps) {
  const classes = [
    "group inline-flex items-center justify-center gap-2 rounded-full font-body font-medium tracking-wide transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    sizeClasses[size],
    variantClasses[variant],
    className,
  ].join(" ");

  const content =
    variant === "primary" ? (
      <>
        <span>{children}</span>
        <span className="text-white/90">
          <Flame />
        </span>
      </>
    ) : (
      children
    );

  if (to) {
    const handleClick = "onClick" in rest ? (rest.onClick as (() => void) | undefined) : undefined;
    return (
      <Link to={to} className={classes} onClick={handleClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
