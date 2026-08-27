import { Link } from "@tanstack/react-router";
import { PalaceMark } from "@/components/mark";
import { hotel, nav } from "@/lib/hotel";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <PalaceMark className="text-champagne" />
            <div>
              <p className="font-display text-2xl">Krishna Palace</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">
                Ambernath East
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-mist">
            {hotel.description}
          </p>
        </div>

        <div className="lg:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">Visit</p>
          <p className="mt-4 text-sm leading-relaxed text-ivory/85">
            {hotel.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
          <p className="mt-3 text-sm text-mist">{hotel.landmark}</p>
        </div>

        <div className="lg:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">Desk</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a className="hover:text-champagne" href={`tel:${hotel.phoneTel}`}>
                {hotel.phoneDisplay}
              </a>
            </li>
            <li>
              Check-in {hotel.checkIn}
              <span className="block text-mist">Check-out {hotel.checkOut}</span>
            </li>
            <li>
              <a className="hover:text-champagne" href={hotel.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a className="hover:text-champagne" href={hotel.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">Explore</p>
          <ul className="mt-4 space-y-3 text-sm">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-champagne">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-taupe sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} Hotel Krishna Palace Ambernath. All rights reserved.</p>
          <p>Smoke-free house · 58 rooms · Additional MIDC</p>
        </div>
      </div>
    </footer>
  );
}
