import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";

/**
 * Magazine table-of-contents row: 01 — Title ······· description / arrow
 * Designed to replace card-grids with an editorial list.
 */
export default function EditorialIndex({ items, accent = "right", className }) {
  return (
    <ul className={cn("divide-y divide-border border-y border-border", className)}>
      {items.map((it, i) => (
        <Reveal key={it.title} delay={i * 60} as="li">
          <article className="group grid grid-cols-12 items-baseline gap-4 py-7 transition-colors duration-500 sm:py-9">
            <span className="col-span-2 number-mark text-base sm:col-span-1 sm:text-lg">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="col-span-10 font-display text-2xl tracking-tight sm:col-span-4 sm:text-3xl">
              {it.title}
            </h3>
            <span className="col-span-12 hidden h-px translate-y-[-6px] flex-1 border-b border-dotted border-border sm:col-span-3 sm:block" />
            <p className="col-span-12 text-sm leading-relaxed text-muted-foreground sm:col-span-4 sm:text-right sm:text-[15px]">
              {it.desc}
            </p>
          </article>
        </Reveal>
      ))}
    </ul>
  );
}
