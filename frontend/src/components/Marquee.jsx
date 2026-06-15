export default function Marquee({ items }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/50 py-6">
      <div className="marquee flex gap-16 whitespace-nowrap">
        {doubled.map((it, i) => (
          <span key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="h-1 w-1 rounded-full bg-accent" />
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}
