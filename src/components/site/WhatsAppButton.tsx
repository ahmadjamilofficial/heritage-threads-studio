import { useEffect, useState } from "react";

interface WhatsAppButtonProps {
  phone?: string;
  message?: string;
  label?: string;
  position?: "bottom-left" | "bottom-right";
}

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.048 0C5.431 0 .151 5.28.151 11.85c0 2.096.548 4.134 1.59 5.94L0 24l6.3-1.654a11.882 11.882 0 005.748 1.47h.006c6.617 0 11.897-5.28 11.897-11.897 0-3.176-1.237-6.165-3.484-8.411" />
  </svg>
);

export function WhatsAppButton({
  phone = "923223213800",
  message = "Hello I would like to book an order.",
  label = "Book an Order with Us",
  position = "bottom-left",
}: WhatsAppButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  const positionClasses =
    position === "bottom-left"
      ? "left-4 sm:left-6"
      : "right-4 sm:right-6";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={[
        "fixed bottom-4 sm:bottom-6 z-[100] flex items-center gap-2.5",
        "rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20",
        "pl-1.5 pr-3 py-1.5 transition-all duration-300 ease-out",
        "hover:scale-105 hover:bg-[#1ebe57] hover:shadow-xl hover:shadow-black/25",
        "focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2",
        positionClasses,
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      ].join(" ")}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
        <WhatsAppIcon className="h-[18px] w-[18px] text-white" />
      </span>
      <span className="max-w-[128px] text-[10px] font-semibold leading-tight sm:max-w-[144px] sm:text-[11px]">
        {label}
      </span>
    </a>
  );
}
