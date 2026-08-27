import { cn } from "@/lib/utils";

export function SectionHead({
  index,
  kicker,
  title,
  lede,
  invert,
}: {
  index?: string;
  kicker?: string;
  title: string;
  lede?: string;
  invert?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3">
        {index ? (
          <span className={cn("text-[11px] tabular-nums tracking-[0.22em]", invert ? "text-champagne" : "text-champagne-deep")}>
            {index}
          </span>
        ) : null}
        {kicker ? (
          <p className={cn("text-[11px] uppercase tracking-[0.22em]", invert ? "text-champagne" : "text-champagne-deep")}>
            {kicker}
          </p>
        ) : null}
      </div>
      <h2 className={cn("mt-3 font-display text-4xl leading-[1.05] sm:text-5xl", invert ? "text-ivory" : "text-ink")}>
        {title}
      </h2>
      {lede ? (
        <p className={cn("mt-4 text-base leading-relaxed", invert ? "text-mist" : "text-taupe")}>{lede}</p>
      ) : null}
    </div>
  );
}
