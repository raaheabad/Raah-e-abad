import { Phone } from "lucide-react";

export default function WhatsAppButton({ text = "Chat on WhatsApp", className = "" }: { text?: string, className?: string }) {
  return (
    <a
      href="https://wa.me/923484656359"
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-brand-dark bg-brand-gold hover:bg-[#d8bf94] shadow-[0_0_15px_rgba(198,168,124,0.3)] transition-all hover:scale-105 duration-300 ${className}`}
    >
      <Phone className="w-5 h-5 mr-3" />
      {text}
    </a>
  );
}
