import { cn } from "@/lib/utils";

/**
 * Editorial pull quote with optional attribution.
 * Uses oversize italic serif, indented from gold rule on the left.
 */
export default function PullQuote({ children, attribution, className }) {
  return (
    <figure className={cn("relative pl-8 sm:pl-12", className)}>
      <span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-px bg-accent" />
      <blockquote className="font-serif-soft text-3xl italic leading-[1.18] tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
        {children}
      </blockquote>
      {attribution && (
        <figcaption className="mt-6 text-[11px] uppercase tracking-[0.32em] text-muted-foreground">
          — {attribution}
        </figcaption>
      )}
    </figure>
  );
}
