import { cn } from "@/lib/utils";

/**
 * Oversize italic roman numeral with a tracked editorial label.
 * Used as a chapter mark for major sections.
 */
export default function ChapterMark({ numeral = "I", label, className }) {
  return (
    <div className={cn("flex items-end gap-6", className)}>
      <span className="roman text-[120px] sm:text-[160px] lg:text-[200px]">{numeral}</span>
      {label && (
        <span className="pb-6 text-[10px] font-medium uppercase tracking-[0.32em] text-muted-foreground">
          {label}
        </span>
      )}
    </div>
  );
}
