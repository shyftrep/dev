import { cn } from "@/lib/utils";

/**
 * Versatile bento tile — supports varied tones (ink/sand/sage/cream) and
 * optional image/icon. Used for asymmetric magazine grids.
 */
const toneStyles = {
  cream: "bg-background border border-border text-foreground",
  sand: "bg-surface border border-border text-foreground",
  sage: "bg-[hsl(165_7%_51%/0.95)] text-background border border-transparent",
  ink: "bg-foreground text-background border border-transparent",
  gold: "bg-[hsl(37_43%_60%/0.95)] text-foreground border border-transparent",
};

export default function BentoTile({
  tone = "cream",
  number,
  title,
  desc,
  icon: Icon,
  image,
  imageAlt,
  className,
  large = false,
}) {
  return (
    <article
      className={cn(
        "relative flex flex-col justify-between overflow-hidden rounded-3xl p-8 sm:p-10",
        large && "sm:p-12 lg:p-14",
        toneStyles[tone],
        className
      )}
    >
      {image && (
        <div className="absolute inset-0 -z-0">
          <img src={image} alt={imageAlt || ""} className="h-full w-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/15 to-transparent" />
        </div>
      )}
      <div className="relative z-10 flex items-start justify-between">
        {number ? (
          <span
            className={cn(
              "number-mark text-sm",
              (tone === "ink" || tone === "sage" || image) && "text-background/80"
            )}
          >
            {number}
          </span>
        ) : (
          <span />
        )}
        {Icon && (
          <Icon
            size={20}
            strokeWidth={1.4}
            className={cn(
              "text-accent",
              (tone === "ink" || tone === "sage" || image) && "text-background"
            )}
          />
        )}
      </div>
      <div className="relative z-10 mt-16">
        {title && (
          <h3
            className={cn(
              "font-display tracking-tight text-balance",
              large ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl sm:text-3xl",
              image && "text-background"
            )}
          >
            {title}
          </h3>
        )}
        {desc && (
          <p
            className={cn(
              "mt-3 max-w-md text-sm leading-relaxed",
              image
                ? "text-background/85"
                : tone === "ink" || tone === "sage"
                ? "text-background/70"
                : "text-muted-foreground"
            )}
          >
            {desc}
          </p>
        )}
      </div>
    </article>
  );
}
