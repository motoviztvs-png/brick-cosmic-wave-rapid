import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SectionHead } from "@/components/section-head";
import { Button } from "@/components/ui/button";
import { amenities, hotel, nearby, policies } from "@/lib/hotel";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "The Hotel — Krishna Palace Ambernath" },
      {
        name: "description",
        content:
          "Business-class boutique hotel with 58 rooms in Additional Ambernath M.I.D.C. Smoke-free, 24-hour desk, dining, and banquet halls.",
      },
    ],
  }),
});

function AboutPage() {
  return (
    <main className="pb-16 md:pb-0">
      <PageHero
        kicker="The hotel"
        title="First of its kind in Ambernath."
        lede="A 58-room business-class boutique hotel on Additional MIDC — close to work, close to the station, and set up for the function that follows."
        image="/images/hero-exterior.jpg"
        imageAlt="Hotel Krishna Palace exterior at dusk"
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead
              kicker="Ambernath East"
              title="A practical luxury, kept in order."
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/80">
              <p>
                Hotel Krishna Palace opened as a boutique business address for Additional Ambernath
                M.I.D.C. — 58 operational rooms across nine floors, with restaurants, bars, and
                banquet halls on the same plot.
              </p>
              <p>
                The house is designed around the industrial week: complimentary Wi-Fi, free private
                parking for about sixty cars, laundry, room service, and a desk that does not close.
                Evenings belong to Sudama, Island Bar, and Top In Town on the eighth floor.
              </p>
              <p>
                Families use the same rooms for temple visits to Ambreshwar Shiv Mandir and for
                weddings in the hall downstairs. The property is smoke-free throughout.
              </p>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-ink/10 bg-ivory p-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-deep">At a glance</p>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-ink/10 pb-3">
                  <dt className="text-taupe">Rooms</dt>
                  <dd>{hotel.roomsCount} across {hotel.floors} floors</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-ink/10 pb-3">
                  <dt className="text-taupe">Check-in / out</dt>
                  <dd>
                    {hotel.checkIn} · {hotel.checkOut}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-ink/10 pb-3">
                  <dt className="text-taupe">Parking</dt>
                  <dd>{hotel.parking} cars, complimentary</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-ink/10 pb-3">
                  <dt className="text-taupe">Banquet</dt>
                  <dd>
                    {hotel.banquetSeated} seated · {hotel.banquetStanding} standing
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-taupe">Guest scores</dt>
                  <dd>Booking.com {hotel.ratingBooking} · Google {hotel.ratingGoogle}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-ink py-16 text-ivory lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-4xl">House facilities</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {amenities.map((item) => (
              <div key={item.title} className="rounded-xl border border-ivory/10 bg-stone px-5 py-5">
                <h3 className="font-medium">{item.title}</h3>
                <p className="mt-1 text-sm text-mist">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl">Around the hotel</h2>
          <ul className="mt-6 space-y-4">
            {nearby.map((item) => (
              <li key={item.name} className="border-t border-ink/10 pt-4">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-taupe">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-4xl">House rules</h2>
          <dl className="mt-6 space-y-3">
            {policies.map((item) => (
              <div key={item.label} className="flex justify-between gap-4 border-t border-ink/10 pt-3 text-sm">
                <dt className="text-taupe">{item.label}</dt>
                <dd className="text-right">{item.value}</dd>
              </div>
            ))}
          </dl>
          <Button asChild variant="ink" className="mt-8">
            <Link to="/contact">Talk to the desk</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
