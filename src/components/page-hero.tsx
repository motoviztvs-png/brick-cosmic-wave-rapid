import { cn } from "@/lib/utils";

type Props = {
  kicker?: string;
  title: string;
  lede?: string;
  image: string;
  imageAlt: string;
  compact?: boolean;
};

export function PageHero({ kicker, title, lede, image, imageAlt, compact }: Props) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-ink", compact ? "min-h-[52vh]" : "min-h-[62vh]")}>
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 size-full object-cover"
        fetchPriority="high"
        decoding="async"
      />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/55 to-ink/25" />
      <div className="relative mx-auto flex min-h-[inherit] max-w-7xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6">
        {kicker ? (
          <p className="reveal text-[11px] uppercase tracking-[0.28em] text-champagne">{kicker}</p>
        ) : null}
        <h1 className="reveal-delay mt-3 max-w-3xl font-display text-5xl leading-[0.95] text-ivory sm:text-6xl md:text-7xl">
          {title}
        </h1>
        {lede ? <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">{lede}</p> : null}
      </div>
    </section>
  );
}
