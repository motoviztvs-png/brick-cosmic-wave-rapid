import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { GoogleMap } from "@/components/google-map";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";
import { hotel } from "@/lib/hotel";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact & Reservations — Hotel Krishna Palace Ambernath" },
      {
        name: "description",
        content: `Call ${hotel.phoneDisplay}. Plot P-35/36, Anand Nagar, Additional Ambernath M.I.D.C., Ambernath East.`,
      },
    ],
  }),
});

function ContactPage() {
  const wa = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(
    "Hello, I would like to enquire about Hotel Krishna Palace Ambernath.",
  )}`;

  return (
    <main className="pb-16 md:pb-0">
      <PageHero
        kicker="Contact"
        title="The desk is awake."
        lede="Call, WhatsApp, or send dates below. Check-in from 2:00 PM · check-out by 12:00 PM."
        image="/images/lobby.jpg"
        imageAlt="Hotel reception"
        compact
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-4xl">Reservations</h2>
          <p className="mt-4 text-sm leading-relaxed text-taupe">
            The fastest confirmation is a phone call. Enquiries through this page are stored for the
            desk and you can forward the reference on WhatsApp.
          </p>
          <div className="mt-8 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-champagne-deep">Phone</p>
              <a href={`tel:${hotel.phoneTel}`} className="mt-2 block font-display text-3xl hover:text-champagne-deep">
                {hotel.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-champagne-deep">Address</p>
              <p className="mt-2 text-sm leading-relaxed">
                {hotel.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="mt-2 text-sm text-taupe">{hotel.landmark}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="ink">
                <a href={`tel:${hotel.phoneTel}`}>
                  <Phone className="size-4" />
                  Call
                </a>
              </Button>
              <Button asChild variant="line">
                <a href={wa} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </Button>
              <Button asChild variant="line">
                <a href={hotel.mapsLink} target="_blank" rel="noreferrer">
                  <MapPin className="size-4" />
                  Maps
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-ink/10 bg-ivory p-5 sm:p-8">
            <h2 className="font-display text-3xl">Send dates</h2>
            <p className="mt-2 text-sm text-taupe">Rooms, rooftop tables, or banquet holds.</p>
            <div className="mt-6">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-4xl">On the map</h2>
        <p className="mt-3 max-w-2xl text-sm text-taupe">
          Plot No. P-35/36, Anand Nagar, Additional Ambernath M.I.D.C. Pin the hotel in Google Maps
          for live traffic from Kalyan, Ulhasnagar, or the station.
        </p>
        <GoogleMap className="mt-8" />
      </section>
    </main>
  );
}
