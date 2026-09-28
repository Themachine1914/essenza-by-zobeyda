interface ProductPhotoProps {
  src: string;
  alt?: string;
  frame?: "stage" | "card" | "thumb";
  className?: string;
}

const frameClass: Record<NonNullable<ProductPhotoProps["frame"]>, string> = {
  stage: "aspect-[4/5] rounded-3xl",
  card: "aspect-[4/5] rounded-2xl",
  thumb: "h-20 w-16 shrink-0 rounded-xl sm:h-24 sm:w-20",
};

/** Studio photos are full scenes (marble, roses, gold), so they fill the frame edge to edge. */
export function ProductPhoto({ src, alt = "", frame = "card", className = "" }: ProductPhotoProps) {
  return (
    <div
      className={[
        "overflow-hidden bg-blush ring-1 ring-rose/10",
        frameClass[frame],
        className,
      ].join(" ")}
    >
      <img
        src={src}
        alt={alt}
        loading={frame === "stage" ? "eager" : "lazy"}
        className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
      />
    </div>
  );
}
