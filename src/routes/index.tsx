import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { GoogleMap } from "@/components/google-map";
import { SectionHead } from "@/components/section-head";
import { Button } from "@/components/ui/button";
import { dining, formatInr, hotel, jsonLd, nearby, rooms } from "@/lib/hotel";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Hotel Krishna Palace Ambernath | Boutique Stay in MIDC" },
      {
        name: "description",
        content: hotel.description,
      },
    ],
  }),
});

function Home() {
  return (
    <main className="pb-16 md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative isolate min-h-[100svh] overflow-hidden bg-ink">
        <img
          src="/images/hero-exterior.jpg"
          alt="Hotel Krishna Palace Ambernath at dusk"
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-ink/30" />
        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-24 pt-28 sm:px-6 lg:pb-28">
          <p className="reveal text-[11px] uppercase tracking-[0.32em] text-champagne">
            Ambernath East · Additional MIDC
          </p>
          <h1 className="reveal mt-4 max-w-4xl font-display text-[3.4rem] leading-[0.9] text-ivory sm:text-7xl md:text-8xl">
            A quiet house
            <span className="block italic text-champagne">above the workday.</span>
          </h1>
          <p className="reveal-delay mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            Fifty-eight rooms, two kitchens, a rooftop bar, and banquet halls — the business-class
            boutique hotel of Ambernath East.
          </p>
          <div className="reveal-delay mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/contact">Reserve a stay</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/rooms">View rooms</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-ivory">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-ink/10 md:grid-cols-4">
          {[
            ["58", "Guest rooms"],
            ["9", "Floors"],
            ["400", "Banquet seats"],
            ["24h", "Front desk"],
          ].map(([value, label]) => (
            <div key={label} className="px-5 py-8 sm:px-8">
              <p className="font-display text-4xl text-ink sm:text-5xl">{value}</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.18em] text-taupe">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHead
              index="01"
              kicker="The hotel"
              title="Built for the MIDC calendar — and for the evening after it."
              lede="Krishna Palace sits on Plot P-35/36 in Additional Ambernath M.I.D.C.: close to factories and offices, 3–4 km from the railway station, and a short drive from the 11th-century Ambreshwar Shiv Mandir."
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-taupe">
              Guests come for overnight business, family functions, and rooftop dinners. The house is
              smoke-free, the desk is awake all night, and parking is on the plot.
            </p>
            <Button asChild variant="line" className="mt-6">
              <Link to="/about">
                The hotel
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="mt-12 overflow-hidden rounded-xl">
          <img
            src="/images/lobby.jpg"
            alt="Reception lobby at Hotel Krishna Palace"
            className="aspect-16/9 w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      <section className="bg-ink py-20 text-ivory lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead
              invert
              index="02"
              kicker="Stay"
              title="Four room types. Fifty-eight keys."
              lede="Classic, Deluxe, Executive, and Suite — all air-conditioned, with private baths and complimentary Wi-Fi."
            />
            <Button asChild variant="outline">
              <Link to="/rooms">All rooms</Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {rooms.map((room) => (
              <Link
                key={room.slug}
                to="/rooms/$slug"
                params={{ slug: room.slug }}
                className="group overflow-hidden rounded-xl bg-stone"
              >
                <div className="aspect-3/2 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-champagne">{room.kicker}</p>
                    <h3 className="mt-1 font-display text-3xl">{room.name}</h3>
                    <p className="mt-1 text-sm text-mist">{room.sleeps}</p>
                  </div>
                  <p className="text-right text-sm">
                    From {formatInr(room.fromPrice)}
                    <span className="block text-mist">per night</span>
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHead
          index="03"
          kicker="Dine"
          title="Sudama downstairs. The city lights upstairs."
          lede="Two restaurants and two bars — vegetarian thalis at Sudama, Indian plates and cocktails at Top In Town on the eighth floor, and a quieter pour at Island Bar."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {dining.map((place) => (
            <Link key={place.slug} to="/dining" className="group block">
              <div className="overflow-hidden rounded-xl">
                <img
                  src={place.image}
                  alt={place.name}
                  className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-champagne-deep">{place.kicker}</p>
              <h3 className="mt-1 font-display text-3xl">{place.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-taupe">{place.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-24">
        <img
          src="/images/banquet.jpg"
          alt="Banquet hall at Hotel Krishna Palace"
          className="absolute inset-0 size-full object-cover opacity-40"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead
            invert
            index="04"
            kicker="Celebrate"
            title="Hall, terrace, and rooms on the same plot."
            lede="Up to 400 seated or 600 standing, in-house catering, and two complimentary changing rooms. Weddings, receptions, and conference days."
          />
          <Button asChild className="mt-8">
            <Link to="/events">Plan an event</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
        <div>
          <SectionHead
            index="05"
            kicker="Find us"
            title="Anand Nagar, Additional MIDC."
            lede={hotel.addressOneLine}
          />
          <ul className="mt-8 space-y-4">
            {nearby.map((item) => (
              <li key={item.name} className="border-t border-ink/10 pt-4">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-taupe">{item.detail}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="ink">
              <a href={hotel.mapsLink} target="_blank" rel="noreferrer">
                <MapPin className="size-4" />
                Open in Google Maps
              </a>
            </Button>
            <Button asChild variant="line">
              <a href={`tel:${hotel.phoneTel}`}>
                <Phone className="size-4" />
                {hotel.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>
        <GoogleMap />
      </section>

      <section className="border-t border-ink/10 bg-ivory-dim/50">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <SectionHead
              kicker="Reserve"
              title="Tell the desk your dates."
              lede="Enquiries reach the 24-hour front desk. For same-day rooms, call or WhatsApp — availability moves quickly around industrial weekdays and wedding weekends."
            />
          </div>
          <BookingForm />
        </div>
      </section>
    </main>
  );
}
