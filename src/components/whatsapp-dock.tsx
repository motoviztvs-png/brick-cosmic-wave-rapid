import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { hotel } from "@/lib/hotel";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.55 2 2.08 6.45 2.08 11.94c0 1.75.46 3.45 1.33 4.95L2 22l5.25-1.38a10 10 0 0 0 4.79 1.22h.01c5.49 0 9.96-4.45 9.96-9.94 0-2.66-1.04-5.16-2.96-7zM12.05 20.15h-.01a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.27-4.34c0-4.57 3.73-8.29 8.32-8.29 2.22 0 4.3.86 5.87 2.43a8.23 8.23 0 0 1 2.43 5.86c0 4.57-3.73 8.21-8.32 8.21zm4.56-6.2c-.25-.12-1.47-.72-1.7-.81-.23-.08-.4-.12-.56.13-.17.24-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74 1.49.64 1.89.7 2.56.59.39-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29z" />
    </svg>
  );
}

export function WhatsAppDock() {
  const wa = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(
    "Hello, I would like to enquire about a stay at Hotel Krishna Palace Ambernath.",
  )}`;

  return (
    <>
      <a
        href={wa}
        target="_blank"
        rel="noreferrer"
        className="fixed right-4 z-40 hidden size-12 items-center justify-center rounded-full bg-ink text-champagne shadow-soft transition-transform duration-150 hover:scale-[1.03] md:bottom-6 md:inline-flex"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon className="size-6" />
      </a>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-ivory/95 p-2 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${hotel.phoneTel}`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-ink/15 text-sm font-medium"
          >
            <Phone className="size-4" />
            Call
          </a>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-ink/15 text-sm font-medium"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
          <Link
            to="/contact"
            className="inline-flex h-12 items-center justify-center rounded-md bg-ink text-sm font-medium text-ivory"
          >
            Reserve
          </Link>
        </div>
      </div>
    </>
  );
}
