import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PalaceMark } from "@/components/mark";
import { Button } from "@/components/ui/button";
import { hotel, nav } from "@/lib/hotel";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200",
        solid
          ? "border-b border-ivory/10 bg-ink/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-3 text-ivory"
          aria-label={`${hotel.name} home`}
        >
          <PalaceMark className="size-8 shrink-0 text-champagne" />
          <span className="min-w-0 leading-tight">
            <span className="block font-display text-lg tracking-wide sm:text-xl">
              Krishna Palace
            </span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-champagne">
              Ambernath
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "text-[11px] uppercase tracking-[0.2em] transition-colors duration-150",
                pathname === item.to || pathname.startsWith(`${item.to}/`)
                  ? "text-champagne"
                  : "text-ivory/75 hover:text-ivory",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${hotel.phoneTel}`}
            className="hidden h-11 items-center gap-2 px-2 text-ivory/80 transition-colors hover:text-ivory md:inline-flex"
            aria-label={`Call ${hotel.phoneDisplay}`}
          >
            <Phone className="size-4" />
            <span className="text-sm">{hotel.phoneDisplay}</span>
          </a>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/contact">Reserve</Link>
          </Button>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center text-ivory lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-ivory/10 bg-ink lg:hidden"
      >
        <nav className="flex flex-col px-4 py-4" aria-label="Mobile">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex min-h-12 items-center border-b border-ivory/10 text-sm uppercase tracking-[0.18em] text-ivory/90"
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-col gap-2">
            <Button asChild>
              <Link to="/contact">Reserve a stay</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={`tel:${hotel.phoneTel}`}>Call the desk</a>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
