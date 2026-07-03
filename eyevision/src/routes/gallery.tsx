import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { GALLERY, IMAGES } from "@/lib/clinic";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Clinic Tour & Gallery | The Eye Cure" },
      {
        name: "description",
        content:
          "Take a visual tour of The Eye Cure — reception, waiting lounge, consultation rooms, diagnostics suite, and surgical theatre in Lahore.",
      },
      { property: "og:title", content: "Gallery — The Eye Cure" },
      { property: "og:description", content: "A visual tour of our clinic in New Garden Town, Lahore." },
      { property: "og:image", content: IMAGES.waitingLounge },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Clinic Tour"
        title="A calm, considered space designed around patients."
        description="From the moment you arrive at reception to your consultation and any procedures — every part of the clinic is designed to feel welcoming, private and professional."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY.map((g, i) => (
            <figure key={i} className="group relative overflow-hidden rounded-lg bg-muted aspect-[4/3]">
              <img src={g.src} alt={g.caption}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/85 to-transparent text-white px-4 py-3 text-sm font-medium">
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
