import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { formatInr, rooms } from "@/lib/hotel";

export const Route = createFileRoute("/rooms/")({
  component: RoomsPage,
  head: () => ({
    meta: [
      { title: "Rooms — Hotel Krishna Palace Ambernath" },
      {
        name: "description",
        content:
          "58 air-conditioned rooms: Classic, Deluxe, Executive, and Palace Suite. Free Wi-Fi, private baths, from ₹2,100 a night.",
      },
    ],
  }),
});

function RoomsPage() {
  return (
    <main className="pb-16 md:pb-0">
      <PageHero
        kicker="Stay"
        title="Rooms with a working quiet."
        lede="Fifty-eight keys across nine floors. Choose a compact Classic for the overnight, or a Suite when you need a sitting room."
        image="/images/room-deluxe.jpg"
        imageAlt="Deluxe room at Hotel Krishna Palace"
      />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="max-w-2xl text-sm text-taupe">
          Tariffs below are starting rates and change with date, occupancy, and extra beds. The desk
          confirms the live price when you enquire.
        </p>
        <div className="mt-12 space-y-16">
          {rooms.map((room, i) => (
            <article key={room.slug} className="grid items-center gap-10 lg:grid-cols-2">
              <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
                <img
                  src={room.image}
                  alt={room.name}
                  className="aspect-3/2 w-full rounded-xl object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-deep">{room.kicker}</p>
                <h2 className="mt-2 font-display text-4xl sm:text-5xl">{room.name}</h2>
                <p className="mt-4 text-base leading-relaxed text-taupe">{room.summary}</p>
                <dl className="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-taupe">From</dt>
                    <dd className="mt-1 font-medium">{formatInr(room.fromPrice)}</dd>
                  </div>
                  <div>
                    <dt className="text-taupe">Sleeps</dt>
                    <dd className="mt-1 font-medium">{room.sleeps}</dd>
                  </div>
                  <div>
                    <dt className="text-taupe">Bed</dt>
                    <dd className="mt-1 font-medium">{room.bed}</dd>
                  </div>
                </dl>
                <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-ink/80">
                  {room.highlights.slice(0, 6).map((item) => (
                    <li key={item} className="border-t border-ink/10 pt-2">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild variant="ink">
                    <Link to="/rooms/$slug" params={{ slug: room.slug }}>
                      Room details
                    </Link>
                  </Button>
                  <Button asChild variant="line">
                    <Link to="/contact">Enquire</Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
