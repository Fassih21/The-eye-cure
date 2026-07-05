import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/site/PageHero";
import { CLINIC } from "@/lib/clinic";
import { MessageCircle, Check, Video, Stethoscope } from "lucide-react";

export const Route = createFileRoute("/teleappointment")({
  head: () => ({
    meta: [
      { title: "Teleappointment | The Eye Cure, Lahore" },
      {
        name: "description",
        content:
          "Book a video consultation with The Eye Cure for follow-ups, prescription queries, or post-operative checks — no clinic visit required.",
      },
      { property: "og:title", content: "Teleappointment — The Eye Cure" },
      { property: "og:description", content: "Book a video consultation with The Eye Cure, Lahore." },
    ],
  }),
  component: TeleappointmentPage,
});

const REASONS = [
  "Post-operative follow-up",
  "Prescription renewal / query",
  "Second opinion on existing report",
  "General eye health question",
  "Other",
];

type FormState = {
  name: string;
  phone: string;
  email: string;
  reason: string;
  date: string;
  time: string;
  notes: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  email: "",
  reason: REASONS[0],
  date: "",
  time: "",
  notes: "",
};

function TeleappointmentPage() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const update =
    (k: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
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
    const text =
      `New teleappointment request — The Eye Cure%0A%0A` +
      `Name: ${form.name}%0A` +
      `Phone: ${form.phone}%0A` +
      (form.email ? `Email: ${form.email}%0A` : "") +
      `Reason: ${form.reason}%0A` +
      `Preferred date: ${form.date}%0A` +
      (form.time ? `Preferred time: ${form.time}%0A` : "") +
      (form.notes ? `%0ANotes: ${form.notes}` : "");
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
        eyebrow="Teleappointment"
        title="Talk to your doctor from anywhere."
        description="Book a video consultation for follow-ups, prescription queries, or a second opinion — without visiting the clinic in person."
      />

      <section className="py-10 md:py-14 bg-secondary/40 border-b border-border/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-6 sm:grid-cols-2">
          <div className="flex gap-4 items-start">
            <div className="h-11 w-11 shrink-0 rounded-full bg-brand-teal/15 flex items-center justify-center text-brand-teal">
              <Video className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-brand-navy">Good for teleappointment</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Post-op follow-ups, prescription renewals, reviewing existing reports, and general questions about
                your eye health.
              </p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="h-11 w-11 shrink-0 rounded-full bg-brand-navy/10 flex items-center justify-center text-brand-navy">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-brand-navy">Needs an in-person visit</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                First-time comprehensive eye exams, new symptoms, or anything needing equipment like OCT scans or a
                slit lamp exam.{" "}
                <a href="/booking" className="text-brand-teal font-semibold underline underline-offset-2">
                  Book a clinic visit instead
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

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
                  We've opened WhatsApp with your details. Send the message and we'll confirm your video
                  consultation slot and share a Google Meet / WhatsApp video link before your appointment.
                </p>
                <button
                  onClick={() => {
                    setForm(initial);
                    setSubmitted(false);
                  }}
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
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={update("phone")}
                      className={inputCls}
                      placeholder="+92 300 0000000"
                    />
                  </Field>
                  <Field label="Email (optional)" error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      className={inputCls}
                      placeholder="you@example.com"
                    />
                  </Field>
                </div>
                <Field label="Reason for teleappointment" required>
                  <select value={form.reason} onChange={update("reason")} className={inputCls}>
                    {REASONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Preferred date" required error={errors.date}>
                    <input
                      type="date"
                      value={form.date}
                      onChange={update("date")}
                      className={inputCls}
                      min={new Date().toISOString().split("T")[0]}
                    />
                  </Field>
                  <Field label="Preferred time (optional)">
                    <input type="time" value={form.time} onChange={update("time")} className={inputCls} />
                  </Field>
                </div>
                <Field label="Notes (optional)">
                  <textarea
                    value={form.notes}
                    onChange={update("notes")}
                    className={`${inputCls} min-h-[110px]`}
                    placeholder="Briefly describe your query or concern"
                  />
                </Field>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white hover:bg-brand-navy/90 transition"
                >
                  <MessageCircle className="h-4 w-4" /> Send request via WhatsApp
                </button>
                <p className="text-xs text-muted-foreground text-center">
                  Submitting opens WhatsApp with your details pre-filled — send the message to confirm. We'll reply
                  with a video call link before your appointment time.
                </p>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="bg-brand-navy text-white rounded-lg p-6">
              <h3 className="font-serif text-xl font-semibold">Prefer to talk to us first?</h3>
              <p className="mt-2 text-sm text-white/70">
                Our reception team can help you decide if a teleappointment is right for you.
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <a href={`tel:${CLINIC.phoneRaw}`} className="block text-brand-teal font-semibold">
                  {CLINIC.phone}
                </a>
                <a
                  href={`https://wa.me/${CLINIC.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-brand-teal font-semibold"
                >
                  WhatsApp: {CLINIC.whatsappDisplay}
                </a>
              </div>
            </div>
            <div className="bg-secondary/60 rounded-lg p-6">
              <h3 className="font-serif text-lg font-semibold text-brand-navy">Clinic hours</h3>
              <ul className="mt-3 space-y-1 text-sm text-foreground/80">
                {CLINIC.hours.map((h) => (
                  <li key={h.day}>
                    <span className="font-medium">{h.day}:</span> {h.time}
                  </li>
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

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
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