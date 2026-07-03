import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CLINIC } from "@/lib/clinic";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location | The Eye Cure, Lahore" },
      {
        name: "description",
        content:
          "Visit The Eye Cure at 5/77 Usman Block, New Garden Town, Lahore. Call +92 304 5001234 or message us on WhatsApp.",
      },
      { property: "og:title", content: "Contact The Eye Cure" },
      { property: "og:description", content: "Address, phone, hours and directions to The Eye Cure, Lahore." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We're here to help — visit, call, or message us."
        description="Find us in New Garden Town, Lahore. Walk-ins are welcome; appointments are recommended."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <InfoRow icon={MapPin} title="Address">
              {CLINIC.address}
              <div className="mt-2">
                <a href={CLINIC.mapsLink} target="_blank" rel="noreferrer"
                  className="text-sm text-brand-teal font-semibold border-b border-brand-teal">
                  Get directions
                </a>
              </div>
            </InfoRow>
            <InfoRow icon={Phone} title="Phone">
              <a href={`tel:${CLINIC.phoneRaw}`}>{CLINIC.phone}</a>
              <div className="text-sm text-muted-foreground mt-1">
                WhatsApp: <a href={`https://wa.me/${CLINIC.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer" className="text-brand-teal">{CLINIC.whatsappDisplay}</a>
              </div>
            </InfoRow>
            <InfoRow icon={Mail} title="Email">
              <a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a>
            </InfoRow>
            <InfoRow icon={Clock} title="Hours">
              {CLINIC.hours.map((h) => (
                <div key={h.day} className="text-sm">
                  <span className="font-medium text-foreground">{h.day}:</span> {h.time}
                </div>
              ))}
            </InfoRow>
          </div>
          <div className="rounded-lg overflow-hidden border border-border shadow-sm aspect-square lg:aspect-auto min-h-[380px]">
            <iframe
              src={CLINIC.mapsEmbed}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map to The Eye Cure Clinic"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function InfoRow({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-11 h-11 rounded-md bg-brand-navy/5 flex items-center justify-center text-brand-navy shrink-0">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="font-serif text-lg font-semibold text-brand-navy">{title}</h3>
        <div className="mt-1 text-foreground/80">{children}</div>
      </div>
    </div>
  );
}
