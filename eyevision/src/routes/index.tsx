import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Microscope, Stethoscope, ShieldCheck, Clock, MapPin } from "lucide-react";
import { CLINIC, IMAGES, SERVICES, TEAM } from "@/lib/clinic";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Eye Cure — Eye Clinic in New Garden Town, Lahore" },
      {
        name: "description",
        content:
          "The Eye Cure is a modern ophthalmology clinic in Lahore led by fellowship-trained consultants. Cataract surgery, LASIK, vitreo-retina, glaucoma and pediatric eye care.",
      },
      { property: "og:title", content: "The Eye Cure — Eye Clinic in New Garden Town, Lahore" },
      {
        property: "og:description",
        content: "Advanced eye care in Lahore. Book a consultation with our fellowship-trained ophthalmologists.",
      },
      { property: "og:image", content: IMAGES.reception },
      { name: "twitter:image", content: IMAGES.reception },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-navy text-white">
        <div className="absolute inset-0">
          <img src={IMAGES.reception} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/95 to-brand-navy/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <p className="text-xs uppercase tracking-[0.24em] text-brand-teal font-semibold">
            Ophthalmology · Lahore
          </p>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl font-semibold leading-[1.05] max-w-3xl">
            Clear vision, expert care —
            <span className="text-brand-teal"> because your eyes deserve the best.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80 leading-relaxed">
            A dedicated ophthalmology practice offering advanced diagnostics, cataract and refractive
            surgery, and specialist vitreo-retina care in the heart of Garden Town.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 rounded-md bg-brand-teal px-6 py-3 text-sm font-semibold text-brand-navy shadow-lg shadow-black/20 hover:bg-brand-teal/90 transition"
            >
              Book an Appointment <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
            >
              Explore Services
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl">
            {[
              { icon: ShieldCheck, label: "Fellowship-trained consultants" },
              { icon: Microscope, label: "Latest diagnostic technology" },
              { icon: Clock, label: "Open until 9 PM" },
              { icon: MapPin, label: "New Garden Town, Lahore" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <item.icon className="h-5 w-5 text-brand-teal mt-0.5 shrink-0" />
                <span className="text-sm text-white/80 leading-snug">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro / About preview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-brand-teal font-semibold">
              About The Eye Cure
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold text-brand-navy">
              A clinic built around one thing — protecting your vision.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              The Eye Cure was established to bring together fellowship-trained ophthalmologists,
              modern surgical technology, and a calm, patient-first environment under a single roof.
              From routine refraction to advanced vitreo-retinal surgery, every visit is unhurried,
              thorough, and grounded in evidence-based care.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <div className="font-serif text-3xl font-semibold text-brand-navy">15+</div>
                <p className="text-sm text-muted-foreground mt-1">Years combined experience</p>
              </div>
              <div>
                <div className="font-serif text-3xl font-semibold text-brand-navy">7</div>
                <p className="text-sm text-muted-foreground mt-1">Core specialty services</p>
              </div>
            </div>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy border-b-2 border-brand-teal pb-1"
            >
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <img src={IMAGES.consultationRoom} alt="Consultation room at The Eye Cure"
              className="rounded-lg shadow-xl object-cover aspect-[4/3] w-full" />
            <div className="absolute -bottom-6 -left-6 hidden md:block bg-brand-teal text-brand-navy p-5 rounded-lg shadow-lg max-w-[220px]">
              <Eye className="h-6 w-6 mb-2" />
              <p className="font-serif text-sm font-semibold leading-snug">
                Every eye tells a story — we listen carefully.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-secondary/40 border-y border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-brand-teal font-semibold">
                Our Services
              </p>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold text-brand-navy max-w-xl">
                Comprehensive ophthalmology, under one roof.
              </h2>
            </div>
            <Link to="/services" className="text-sm font-semibold text-brand-navy inline-flex items-center gap-1">
              View all services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((s) => (
              <div key={s.slug} className="group bg-card rounded-lg p-6 border border-border/70 hover:border-brand-teal transition">
                <div className="w-11 h-11 rounded-md bg-brand-navy/5 flex items-center justify-center text-brand-navy mb-4">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-brand-navy">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.short}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team preview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.24em] text-brand-teal font-semibold">
              Meet the Consultants
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-semibold text-brand-navy">
              Care led by experienced ophthalmologists.
            </h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {TEAM.map((doc) => (
              <div key={doc.name} className="bg-card rounded-lg overflow-hidden border border-border/70">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-brand-navy">{doc.name}</h3>
                  <p className="text-sm text-brand-teal font-medium mt-1">{doc.role}</p>
                  <p className="text-sm text-muted-foreground mt-3">
                    {doc.credentials.slice(0, 2).join(" · ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/team" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy border-b-2 border-brand-teal pb-1">
              View full team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-navy text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold">
            Ready to see clearly?
          </h2>
          <p className="mt-4 text-white/75 max-w-2xl mx-auto">
            Book a consultation with our specialists. Walk-ins are welcome, but scheduling ahead
            helps us give you our undivided attention.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/booking" className="inline-flex items-center gap-2 rounded-md bg-brand-teal px-6 py-3 text-sm font-semibold text-brand-navy hover:bg-brand-teal/90 transition">
              Book Appointment
            </Link>
            <a href={`tel:${CLINIC.phoneRaw}`} className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
              Call {CLINIC.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
