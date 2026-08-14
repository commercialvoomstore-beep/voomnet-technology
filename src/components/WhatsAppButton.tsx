import { MessageCircle, PhoneCall } from "lucide-react";

export const WHATSAPP_NUMBER = "2250501667171";
export const PHONE_DISPLAY = "+225 05 01 66 71 71";
export const PHONE_TEL = "tel:+2250501667171";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Bonjour Voomnet Technology, je souhaite obtenir des informations sur vos services.",
  );

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <a
        href={PHONE_TEL}
        aria-label="Appeler Voomnet Technology"
        className="flex items-center gap-2 rounded-full bg-primary px-4 py-3 font-semibold text-primary-foreground shadow-xl transition-transform hover:-translate-y-0.5 hover:shadow-2xl"
      >
        <PhoneCall className="h-6 w-6" aria-hidden="true" />
        <span className="text-xs sm:text-sm">{PHONE_DISPLAY}</span>
      </a>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter Voomnet Technology sur WhatsApp"
        className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 font-semibold text-white shadow-xl transition-transform hover:-translate-y-0.5 hover:shadow-2xl"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        <span className="text-sm sm:hidden">Contactez-nous</span>
        <span className="hidden text-sm sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
