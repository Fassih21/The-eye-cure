import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { EQUIPMENT, IMAGES } from "@/lib/clinic";

export const Route = createFileRoute("/equipment")({
  head: () => ({
    meta: [
      { title: "Equipment & Technology | The Eye Cure" },
      {
        name: "description",
        content:
          "Explore the diagnostic and surgical technology at The Eye Cure — excimer laser, operating microscope, slit lamp, OCT and more.",
      },
      { property: "og:title", content: "Equipment & Technology — The Eye Cure" },
      { property: "og:description", content: "Modern ophthalmology equipment powering precise diagnosis and treatment." },
      { property: "og:image", content: IMAGES.lasikMachine },
    ],
  }),
  component: EquipmentPage,
});

function EquipmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        title="Modern equipment. Meaningful results."
        description="We invest in the diagnostic and surgical technology that translates directly into safer procedures, faster recovery, and better vision outcomes."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-2">
          {EQUIPMENT.map((e) => (
            <article key={e.name} className="bg-card rounded-lg overflow-hidden border border-border/70">
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <img src={e.image} alt={e.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h2 className="font-serif text-xl font-semibold text-brand-navy">{e.name}</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{e.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
