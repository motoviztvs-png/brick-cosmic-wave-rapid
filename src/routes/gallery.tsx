import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { gallery } from "@/lib/hotel";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
  head: () => ({
    meta: [
      { title: "Gallery — Hotel Krishna Palace Ambernath" },
      {
        name: "description",
        content: "Rooms, Sudama restaurant, Top In Town rooftop, Island Bar, lobby, and banquet hall.",
      },
    ],
  }),
});

function GalleryPage() {
  return (
    <main className="pb-16 md:pb-0">
      <PageHero
        kicker="Look"
        title="The house, in stills."
        lede="Rooms, kitchens, the rooftop, and the hall — a walk through Krishna Palace Ambernath."
        image="/images/lobby.jpg"
        imageAlt="Hotel lobby"
        compact
      />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((item) => (
            <figure key={item.src} className="mb-4 break-inside-avoid">
              <img
                src={item.src}
                alt={item.alt}
                className="w-full rounded-xl object-cover"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="mt-2 text-[11px] uppercase tracking-[0.16em] text-taupe">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </main>
  );
}
