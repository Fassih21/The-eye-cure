import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CLINIC } from "@/lib/clinic";
import { Smartphone, Landmark, CreditCard } from "lucide-react";

export const Route = createFileRoute("/payment")({
  head: () => ({
    meta: [
      { title: "Payment Options | The Eye Cure" },
      {
        name: "description",
        content:
          "Payment options at The Eye Cure — cash, card, Easypaisa, and bank transfer. Share your payment receipt to confirm your appointment.",
      },
      { property: "og:title", content: "Payment Options — The Eye Cure" },
      { property: "og:description", content: "How to pay for your consultation or procedure at The Eye Cure." },
    ],
  }),
  component: PaymentPage,
});

function PaymentPage() {
  const whatsapp = `https://wa.me/${CLINIC.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hello, I would like to share my payment receipt for my appointment at The Eye Cure.",
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Payment"
        title="Simple, secure payment options."
        description="Pay by card at reception, or use Easypaisa or a bank transfer in advance. Share your receipt on WhatsApp and we'll confirm your appointment right away."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-3">
          <Method icon={CreditCard} title="At the Clinic">
            <p>Pay by cash or Visa / Mastercard debit and credit cards at our reception.</p>
          </Method>
          <Method icon={Smartphone} title="Easypaisa">
            <Detail label="Account title">The Eye Cure Clinic</Detail>
            <Detail label="Account number">To be provided</Detail>
            <p className="text-xs text-muted-foreground mt-3">Please share the exact payment details with our reception before transferring.</p>
          </Method>
          <Method icon={Landmark} title="Bank Transfer">
            <Detail label="Bank">To be provided</Detail>
            <Detail label="Account title">The Eye Cure Clinic</Detail>
            <Detail label="IBAN">To be provided</Detail>
          </Method>
        </div>

        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-14 bg-brand-navy text-white rounded-lg p-8 text-center">
          <h2 className="font-serif text-2xl font-semibold">Share your payment receipt</h2>
          <p className="mt-3 text-white/75 text-sm">
            After paying via Easypaisa or bank transfer, send us the screenshot on WhatsApp so we can
            confirm your appointment.
          </p>
          <a href={whatsapp} target="_blank" rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-brand-teal px-6 py-3 text-sm font-semibold text-brand-navy hover:bg-brand-teal/90 transition">
            Share receipt on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

function Method({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-card p-6 rounded-lg border border-border/70">
      <div className="w-11 h-11 rounded-md bg-brand-navy/5 flex items-center justify-center text-brand-navy mb-4">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-serif text-lg font-semibold text-brand-navy">{title}</h3>
      <div className="mt-3 text-sm text-foreground/80 space-y-2">{children}</div>
    </div>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="font-medium text-foreground">{children}</div>
    </div>
  );
}
