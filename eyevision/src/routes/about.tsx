import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { IMAGES } from "@/lib/clinic";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Eye Cure Clinic, Lahore" },
      {
        name: "description",
        content:
          "Learn about The Eye Cure — a modern eye clinic in Lahore combining fellowship-trained ophthalmologists with the latest diagnostic and surgical technology.",
      },
      { property: "og:title", content: "About The Eye Cure" },
      { property: "og:description", content: "Our story, mission and approach to eye care in Lahore." },
      { property: "og:image", content: IMAGES.consultationRoom },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const values = [
    { title: "Patient-first care", body: "Unhurried consultations, honest advice, and treatment plans built around you." },
    { title: "Evidence-based medicine", body: "Every recommendation grounded in current, peer-reviewed ophthalmology." },
    { title: "Modern technology", body: "Diagnostic and surgical equipment kept current with international standards." },
    { title: "Continuity of care", body: "From your first visit to follow-up, you see the same consultant every time." },
  ];
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Ophthalmology, delivered with the calm and precision your eyes deserve."
        description="The Eye Cure was founded to bring hospital-grade ophthalmology into a warm, patient-focused clinic — where advanced technology meets unhurried, personal care."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-2 items-start">
          <img src={IMAGES.consultationRoom} alt="Inside The Eye Cure"
            className="rounded-lg shadow-lg aspect-[4/3] w-full object-cover" />
          <div>
            <h2 className="font-serif text-3xl font-semibold text-brand-navy">Our story</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              The Eye Cure was established by a team of fellowship-trained ophthalmologists with a
              shared vision — to offer Lahore a dedicated eye clinic where cataract surgery, LASIK,
              vitreo-retinal care, glaucoma management, and pediatric ophthalmology are all
              delivered under one roof, without compromise.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our consultants are affiliated with leading teaching hospitals — Mayo Hospital / KEMU,
              Al Aleem Medical College and Gulab Devi Teaching Hospital — bringing academic rigour
              into every consultation.
            </p>
          </div>
        </div>
      </section>
      <section className="py-16 bg-secondary/40 border-y border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-brand-navy text-center">What we stand for</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="bg-card p-6 rounded-lg border border-border/70">
                <CheckCircle2 className="h-6 w-6 text-brand-teal" />
                <h3 className="mt-3 font-serif text-lg font-semibold text-brand-navy">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
