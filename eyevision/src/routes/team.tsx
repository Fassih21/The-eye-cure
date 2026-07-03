import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { TEAM, IMAGES } from "@/lib/clinic";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team — Consultant Ophthalmologists | The Eye Cure" },
      {
        name: "description",
        content:
          "Meet the consultants at The Eye Cure — fellowship-trained ophthalmologists with academic affiliations at KEMU, Mayo Hospital, and Al Aleem Medical College.",
      },
      { property: "og:title", content: "Our Team — The Eye Cure" },
      { property: "og:description", content: "Fellowship-trained ophthalmologists leading care at The Eye Cure, Lahore." },
      { property: "og:image", content: IMAGES.drBokhari },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="Meet the consultants behind The Eye Cure."
        description="Our ophthalmologists combine international training, sub-specialty expertise, and years of surgical experience — with a shared commitment to unhurried, patient-centred care."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
          {TEAM.map((doc, i) => (
            <article key={doc.name} className={`grid gap-10 md:grid-cols-5 items-center ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
              <div className="md:col-span-2">
                <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-lg bg-muted">
                  <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="md:col-span-3">
                <p className="text-xs uppercase tracking-[0.24em] text-brand-teal font-semibold">
                  {doc.role}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">{doc.name}</h2>
                <ul className="mt-5 space-y-2">
                  {doc.credentials.map((c) => (
                    <li key={c} className="flex gap-3 text-sm text-foreground/80">
                      <span className="h-1.5 w-1.5 mt-2 rounded-full bg-brand-teal shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
