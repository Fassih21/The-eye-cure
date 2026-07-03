import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { CLINIC, SERVICES } from "@/lib/clinic";
import { MessageCircle, Check } from "lucide-react";

export const Route = createFileRoute("/booking")({
  head: () => ({
    meta: [
      { title: "Book an Appointment | The Eye Cure, Lahore" },
      {
        name: "description",
        content:
          "Book an appointment at The Eye Cure. Choose your preferred date, service, and consultant — or message us directly on WhatsApp.",
      },
      { property: "og:title", content: "Book an Appointment — The Eye Cure" },
      { property: "og:description", content: "Reserve your consultation at The Eye Cure, Lahore." },
    ],
  }),
  component: BookingPage,
});

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  email: "",
  service: SERVICES[0].title,
  date: "",
  time: "",
  message: "",
};

function BookingPage() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your full name";
    const phoneClean = form.phone.replace(/[^\d+]/g, "");
    if (!/^\+?\d{10,15}$/.test(phoneClean)) e.phone = "Enter a valid phone number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.date) e.date = "Select a preferred date";
    return e;
  };

  const buildWhatsAppUrl = () => {
    const text = `New appointment request — The Eye Cure%0A%0A`
      + `Name: ${form.name}%0A`
      + `Phone: ${form.phone}%0A`
      + (form.email ? `Email: ${form.email}%0A` : "")
      + `Service: ${form.service}%0A`
      + `Preferred date: ${form.date}%0A`
      + (form.time ? `Preferred time: ${form.time}%0A` : "")
      + (form.message ? `%0AMessage: ${form.message}` : "");
    return `https://wa.me/${CLINIC.whatsapp.replace(/[^0-9]/g, "")}?text=${text}`;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSubmitted(true);
    window.open(buildWhatsAppUrl(), "_blank");
  };

  return (
    <>
      <PageHero
        eyebrow="Book an Appointment"
        title="Reserve your consultation."
        description="Fill in the form below and we'll confirm your appointment on WhatsApp. Prefer to talk? Call us directly or send a WhatsApp message."
      />
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 bg-card border border-border/70 rounded-lg p-6 md:p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-10">
                <div className="mx-auto h-14 w-14 rounded-full bg-brand-teal/15 flex items-center justify-center text-brand-teal">
                  <Check className="h-7 w-7" />
                </div>
                <h2 className="mt-5 font-serif text-2xl font-semibold text-brand-navy">Request sent</h2>
                <p className="mt-2 text-muted-foreground max-w-md mx-auto">
                  We've opened WhatsApp with your details. Please send the message so we can confirm
                  your appointment.
                </p>
                <button
                  onClick={() => { setForm(initial); setSubmitted(false); }}
                  className="mt-6 text-sm font-semibold text-brand-navy border-b-2 border-brand-teal pb-1"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5" noValidate>
                <Field label="Full name" required error={errors.name}>
                  <input value={form.name} onChange={update("name")} className={inputCls} placeholder="Your name" />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Phone number" required error={errors.phone}>
                    <input type="tel" value={form.phone} onChange={update("phone")} className={inputCls} placeholder="+92 300 0000000" />
                  </Field>
                  <Field label="Email (optional)" error={errors.email}>
                    <input type="email" value={form.email} onChange={update("email")} className={inputCls} placeholder="you@example.com" />
                  </Field>
                </div>
                <Field label="Service" required>
                  <select value={form.service} onChange={update("service")} className={inputCls}>
                    {SERVICES.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
                    <option value="General Consultation">General Consultation</option>
                  </select>
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Preferred date" required error={errors.date}>
                    <input type="date" value={form.date} onChange={update("date")} className={inputCls} min={new Date().toISOString().split("T")[0]} />
                  </Field>
                  <Field label="Preferred time (optional)">
                    <input type="time" value={form.time} onChange={update("time")} className={inputCls} />
                  </Field>
                </div>
                <Field label="Message (optional)">
                  <textarea value={form.message} onChange={update("message")} className={`${inputCls} min-h-[110px]`} placeholder="Tell us briefly about your concern" />
                </Field>
                <button type="submit" className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy/90 transition">
                  <MessageCircle className="h-4 w-4" /> Send request via WhatsApp
                </button>
                <p className="text-xs text-muted-foreground text-center">
                  Submitting opens WhatsApp with your details pre-filled — send the message to confirm.
                </p>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="bg-brand-navy text-white rounded-lg p-6">
              <h3 className="font-serif text-xl font-semibold">Prefer to talk to us?</h3>
              <p className="mt-2 text-sm text-white/70">Our reception team is happy to help during clinic hours.</p>
              <div className="mt-4 space-y-2 text-sm">
                <a href={`tel:${CLINIC.phoneRaw}`} className="block text-brand-teal font-semibold">{CLINIC.phone}</a>
                <a href={`https://wa.me/${CLINIC.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noreferrer" className="block text-brand-teal font-semibold">WhatsApp: {CLINIC.whatsappDisplay}</a>
              </div>
            </div>
            <div className="bg-secondary/60 rounded-lg p-6">
              <h3 className="font-serif text-lg font-semibold text-brand-navy">Clinic hours</h3>
              <ul className="mt-3 space-y-1 text-sm text-foreground/80">
                {CLINIC.hours.map((h) => (
                  <li key={h.day}><span className="font-medium">{h.day}:</span> {h.time}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

const inputCls =
  "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-teal focus:border-brand-teal";

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">
        {label} {required && <span className="text-brand-teal">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
