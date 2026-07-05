import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from "lucide-react";
import { Logo } from "./Logo";
import { CLINIC } from "@/lib/clinic";

export function Footer() {
  return (
    <footer className="mt-20 bg-brand-navy text-white/85">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="[&_span]:!text-white">
            <Logo variant="light" />
          </div>
          <p className="mt-4 max-w-md text-sm text-white/70 leading-relaxed">
            {CLINIC.tagline}. A dedicated ophthalmology practice offering advanced
            diagnostics, cataract and refractive surgery, and specialist vitreo-retina care.
          </p>
          <div className="mt-5 flex gap-3">
            <a href={CLINIC.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"
              className="rounded-full border border-white/20 p-2 hover:bg-white/10">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={CLINIC.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"
              className="rounded-full border border-white/20 p-2 hover:bg-white/10">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-serif text-base text-white mb-3">Visit us</h3>
          <ul className="space-y-3 text-sm text-white/75">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-brand-teal shrink-0" />{CLINIC.address}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-brand-teal shrink-0" /><a href={`tel:${CLINIC.phoneRaw}`}>{CLINIC.phone}</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-brand-teal shrink-0" /><a href={`mailto:${CLINIC.email}`}>{CLINIC.email}</a></li>
            <li className="flex gap-2"><Clock className="h-4 w-4 mt-0.5 text-brand-teal shrink-0" />
              <span>
                {CLINIC.hours.map((h) => (
                  <span key={h.day} className="block">{h.day}: {h.time}</span>
                ))}
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-base text-white mb-3">Explore</h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/team" className="hover:text-white">Our Team</Link></li>
            <li><Link to="/equipment" className="hover:text-white">Equipment</Link></li>
            <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
            <li><Link to="/booking" className="hover:text-white">Book Appointment</Link></li>
            <li><Link to="/teleappointment" className="hover:text-white">Teleappointment</Link></li>
            <li><Link to="/payment" className="hover:text-white">Payment</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-xs text-white/50 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} The Eye Cure. All rights reserved.</span>
          <span>Lahore, Pakistan</span>
        </div>
      </div>
    </footer>
  );
}