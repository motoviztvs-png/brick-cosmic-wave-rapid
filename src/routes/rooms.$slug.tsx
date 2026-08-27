import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { formatInr, roomBySlug, rooms } from "@/lib/hotel";

export const Route = createFileRoute("/rooms/$slug")({
  component: RoomDetailPage,
  loader: ({ params }) => {
    const room = roomBySlug(params.slug);
    if (!room) throw notFound();
    return { room };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.room.name} — Hotel Krishna Palace Ambernath`
          : "Room — Hotel Krishna Palace Ambernath",
      },
    ],
  }),
});

function RoomDetailPage() {
  const { room } = Route.useLoaderData();
  const others = rooms.filter((item) => item.slug !== room.slug);

  return (
    <main className="pb-16 md:pb-0">
      <PageHero
        kicker="Stay"
        title={room.name}
        lede={room.summary}
        image={room.image}
        imageAlt={room.name}
        compact
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              ["From", formatInr(room.fromPrice)],
              ["Size", room.size],
              ["Sleeps", room.sleeps],
              ["Bed", room.bed],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-ink/10 pt-3">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-taupe">{k}</dt>
                <dd className="mt-2 text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-12 font-display text-3xl">In the room</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {room.highlights.map((item) => (
              <li key={item} className="rounded-lg border border-ink/10 bg-ivory px-4 py-3 text-sm">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm leading-relaxed text-taupe">
            Check-in from 2:00 PM, check-out by 12:00 PM. Extra beds and late checkout are subject to
            the desk. The house is smoke-free.
          </p>
        </div>
        <aside className="rounded-xl border border-ink/10 bg-ivory-dim/60 p-6 lg:col-span-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-deep">Reserve this room</p>
          <p className="mt-3 font-display text-3xl">From {formatInr(room.fromPrice)}</p>
          <p className="mt-2 text-sm text-taupe">Indicative tariff · confirmed by the desk</p>
          <div className="mt-6 flex flex-col gap-3">
            <Button asChild variant="ink">
              <Link to="/contact">Send an enquiry</Link>
            </Button>
            <Button asChild variant="line">
              <a href="tel:+918421298323">Call +91 84212 98323</a>
            </Button>
          </div>
        </aside>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-3xl">Other rooms</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {others.map((item) => (
            <Link key={item.slug} to="/rooms/$slug" params={{ slug: item.slug }} className="group">
              <img
                src={item.image}
                alt={item.name}
                className="aspect-3/2 w-full rounded-xl object-cover"
                loading="lazy"
              />
              <p className="mt-3 font-display text-2xl group-hover:text-champagne-deep">{item.name}</p>
              <p className="text-sm text-taupe">From {formatInr(item.fromPrice)}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
