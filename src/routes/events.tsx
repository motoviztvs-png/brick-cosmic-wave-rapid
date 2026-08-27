import { createFileRoute, Link } from "@tanstack/react-router";
import { BookingForm } from "@/components/booking-form";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { events } from "@/lib/hotel";

export const Route = createFileRoute("/events")({
  component: EventsPage,
  head: () => ({
    meta: [
      { title: "Banquets & Conferences — Hotel Krishna Palace Ambernath" },
      {
        name: "description",
        content:
          "Banquet hall for 400 seated or 600 standing, conference rooms, in-house catering, and 58 guest rooms on the same plot in Ambernath MIDC.",
      },
    ],
  }),
});

function EventsPage() {
  return (
    <main className="pb-16 md:pb-0">
      <PageHero
        kicker="Celebrate"
        title="Hall, terrace, and a hotel upstairs."
        lede={events.summary}
        image="/images/banquet.jpg"
        imageAlt="Banquet hall set for a celebration"
      />

      <section className="border-b border-ink/10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
          {events.capacities.map((item) => (
            <div key={item.label} className="border-r border-ink/10 px-5 py-8 last:border-r-0 sm:px-8">
              <p className="font-display text-3xl sm:text-4xl">{item.value}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-taupe">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl">What the house includes</h2>
          <ul className="mt-6 space-y-3">
            {events.includes.map((item) => (
              <li key={item} className="border-t border-ink/10 pt-3 text-sm leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-4xl">Occasions</h2>
          <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {events.occasions.map((item) => (
              <li key={item} className="rounded-lg border border-ink/10 px-4 py-3 text-sm">
                {item}
              </li>
            ))}
          </ul>
          <h3 className="mt-10 font-display text-3xl">Indicative catering</h3>
          <dl className="mt-4 grid grid-cols-2 gap-4">
            {events.plates.map((item) => (
              <div key={item.label} className="border-t border-ink/10 pt-3">
                <dt className="text-[11px] uppercase tracking-[0.16em] text-taupe">{item.label}</dt>
                <dd className="mt-1 text-sm font-medium">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-taupe">Taxes on food and beverage extra (18%). Menus confirmed with the events desk.</p>
        </div>
      </section>

      <section className="bg-ivory-dim/50">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-deep">Hold a date</p>
            <h2 className="mt-2 font-display text-4xl">Tell us the occasion</h2>
            <p className="mt-4 text-sm leading-relaxed text-taupe">
              Share a preferred date, headcount, and whether you need rooms. The events desk will
              return with hall availability and a menu.
            </p>
            <Button asChild variant="line" className="mt-6">
              <Link to="/contact">Or write from Contact</Link>
            </Button>
          </div>
          <BookingForm defaultIntent="event" />
        </div>
      </section>
    </main>
  );
}
