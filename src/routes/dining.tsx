import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { dining, hotel } from "@/lib/hotel";

export const Route = createFileRoute("/dining")({
  component: DiningPage,
  head: () => ({
    meta: [
      { title: "Dining — Sudama, Top In Town & Island Bar" },
      {
        name: "description",
        content:
          "Sudama vegetarian multi-cuisine restaurant, Top In Town 8th-floor rooftop kitchen & bar, and Island Bar at Hotel Krishna Palace Ambernath.",
      },
    ],
  }),
});

function DiningPage() {
  return (
    <main className="pb-16 md:pb-0">
      <PageHero
        kicker="Dine"
        title="Three rooms. One kitchen house."
        lede="Eat downstairs at Sudama, take the evening to the eighth-floor terrace, or sit a while at Island Bar."
        image="/images/dine-rooftop.jpg"
        imageAlt="Top In Town rooftop at Hotel Krishna Palace"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        {dining.map((place, i) => (
          <article
            key={place.slug}
            id={place.slug}
            className="grid items-center gap-10 border-b border-ink/10 py-16 first:pt-0 last:border-b-0 lg:grid-cols-2"
          >
            <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
              <img
                src={place.image}
                alt={place.name}
                className="aspect-4/3 w-full rounded-xl object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-deep">{place.kicker}</p>
              <h2 className="mt-2 font-display text-5xl">{place.name}</h2>
              <p className="mt-2 text-sm text-taupe">
                {place.hours} · {place.priceGuide}
              </p>
              <p className="mt-5 text-base leading-relaxed text-ink/80">{place.summary}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {place.notes.map((note) => (
                  <li key={note} className="border-t border-ink/10 pt-2 text-sm">
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <section className="bg-ink px-4 py-16 text-ivory sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">A table tonight</p>
            <h2 className="mt-2 font-display text-4xl">Reserve Sudama or the rooftop</h2>
            <p className="mt-3 max-w-xl text-sm text-mist">
              Walk-ins are welcome when the room allows. For groups and terrace evenings, call the
              desk on {hotel.phoneDisplay}.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <Link to="/contact">Enquire</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={`tel:${hotel.phoneTel}`}>Call the desk</a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
