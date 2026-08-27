import { hotel } from "@/lib/hotel";
import { cn } from "@/lib/utils";

export function GoogleMap({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-ink/10 bg-ivory-dim", className)}>
      <iframe
        title="Hotel Krishna Palace Ambernath on Google Maps"
        src={hotel.mapsEmbed}
        className="h-[min(420px,70vh)] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
