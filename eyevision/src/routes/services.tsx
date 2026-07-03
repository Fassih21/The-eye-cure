import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { SERVICES, IMAGES } from "@/lib/clinic";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Cataract, LASIK, Retina & More | The Eye Cure" },
      {
        name: "description",
        content:
          "Comprehensive eye care services at The Eye Cure Lahore — cataract surgery, LASIK, vitreo-retina, glaucoma, pediatric ophthalmology, refraction, and diabetic eye screening.",
      },
      { property: "og:title", content: "Services — The Eye Cure" },
      { property: "og:description", content: "Advanced ophthalmology services under one roof in Lahore." },
      { property: "og:image", content: IMAGES.surgery },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Advanced ophthalmology, delivered with precision."
        description="From routine eye examinations to complex retinal surgery — every service at The Eye Cure is performed by fellowship-trained consultants using modern technology."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article key={s.slug} className="bg-card p-8 rounded-lg border border-border/70 hover:border-brand-teal transition">
              <h2 className="font-serif text-2xl font-semibold text-brand-navy">{s.title}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{s.long}</p>
              <Link to="/booking" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy border-b border-brand-teal pb-0.5">
                Book consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
