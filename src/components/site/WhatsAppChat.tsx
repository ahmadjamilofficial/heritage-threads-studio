import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "923223213800";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export function WhatsAppChat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 left-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:scale-110"
    >
      <MessageCircle size={28} strokeWidth={1.8} />
    </a>
  );
}
