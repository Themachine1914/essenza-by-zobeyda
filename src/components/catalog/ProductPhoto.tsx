interface ProductPhotoProps {
  src: string;
  alt?: string;
  frame?: "stage" | "wide" | "thumb";
  className?: string;
}

const frameClass: Record<NonNullable<ProductPhotoProps["frame"]>, string> = {
  stage: "aspect-square",
  wide: "aspect-[4/3]",
  thumb: "h-20 w-16 shrink-0 sm:h-24 sm:w-20",
};

const padClass: Record<NonNullable<ProductPhotoProps["frame"]>, string> = {
  stage: "p-5 sm:p-6",
  wide: "p-6",
  thumb: "p-1",
};

/** Studio-shot white, matched so the photo does not sit on a second beige plate. */
const STAGE = "bg-[#F6F4F3]";

export function ProductPhoto({
  src,
  alt = "",
  frame = "stage",
  className = "",
}: ProductPhotoProps) {
  return (
    <div
      className={[
        "overflow-hidden rounded-2xl",
        STAGE,
        "ring-1 ring-ink/10",
        "shadow-[0_1px_2px_rgba(43,36,32,0.06),0_16px_36px_-12px_rgba(43,36,32,0.28),0_8px_16px_-8px_rgba(43,36,32,0.12)]",
        "transition-shadow duration-300 motion-reduce:transition-none",
        "motion-safe:group-hover:shadow-[0_2px_6px_rgba(43,36,32,0.08),0_22px_44px_-12px_rgba(43,36,32,0.32)]",
        frameClass[frame],
        className,
      ].join(" ")}
    >
      <img
        src={src}
        alt={alt}
        className={[
          "h-full w-full object-contain",
          STAGE,
          padClass[frame],
          "transition-transform duration-500 motion-safe:group-hover:scale-[1.03]",
        ].join(" ")}
      />
    </div>
  );
}
