import { cn } from "@/lib/utils";

/**
 * Magazine "rubrik": a vertical column-rule label, paired with a horizontal
 * section title. Use this to break the eyebrow-headline rhythm.
 */
export default function Rubrik({ label, title, kicker, className, children }) {
  return (
    <div className={cn("grid grid-cols-[auto_1fr] gap-6 sm:gap-10", className)}>
      <div className="flex flex-col items-center pt-2">
        <span className="label-vertical">{label}</span>
        <span className="mt-4 h-24 w-px bg-accent sm:h-32" />
      </div>
      <div>
        {kicker && (
          <p className="font-serif-soft text-xl italic text-accent sm:text-2xl">{kicker}</p>
        )}
        {title && (
          <h2 className="mt-3 font-display text-4xl leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
            {title}
          </h2>
        )}
        {children}
      </div>
    </div>
  );
}
