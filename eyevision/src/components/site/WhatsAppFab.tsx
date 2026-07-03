import { MessageCircle } from "lucide-react";
import { CLINIC } from "@/lib/clinic";

export function WhatsAppFab() {
  const href = `https://wa.me/${CLINIC.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    "Hello, I'd like to book an appointment at The Eye Cure.",
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-black/20 hover:bg-[#1ebe57] transition"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="text-sm font-semibold hidden sm:inline">WhatsApp</span>
    </a>
  );
}
