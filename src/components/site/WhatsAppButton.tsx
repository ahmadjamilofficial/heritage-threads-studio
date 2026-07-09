import { useEffect, useState } from "react";

interface WhatsAppButtonProps {
  phone?: string;
  message?: string;
  label?: string;
  position?: "bottom-left" | "bottom-right";
}

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 2.9c7.2 0 13.1 5.9 13.1 13.1 0 7.2-5.9 13.1-13.1 13.1-2.2 0-4.3-.6-6.2-1.6L2.9 29l1.5-5.6C3.2 21.3 2.9 19.7 2.9 18 2.9 10.8 8.8 2.9 16 2.9zm0 2.2c-6 0-10.9 4.9-10.9 10.9 0 1.5.3 3 .9 4.4l.3.7-1 3.7 3.8-1 .7.4c1.3.7 2.7 1.1 4.2 1.1 6 0 10.9-4.9 10.9-10.9S22 5.1 16 5.1zm4.7 6.3c.3 0 .5.1.6.3.2.2.3.5.3.8 0 .8-.3 1.5-.8 2.2-.7 1-1.8 1.7-3.1 1.7-.5 0-1-.1-1.4-.3-.3-.1-.5-.2-.6-.3-.1 0-.2-.1-.3-.1-.2 0-.4.1-.6.3-.2.2-.4.5-.6.7-.1.1-.2.2-.3.2-.1 0-.2-.1-.3-.1-.2-.2-.1-.5.1-.8.3-.4.7-.8 1.1-1.1.2-.1.3-.2.3-.4 0-.2-.1-.4-.2-.6-.3-.5-.5-1.1-.5-1.7 0-1.1.6-2 1.5-2.5.7-.4 1.5-.6 2.3-.6.7 0 1.4.2 2 .5.3.2.5.4.6.7.1.2.1.4.1.6z" />
  </svg>
);

export function WhatsAppButton({
  phone = "923223213800",
  message = "Hello! I would like to book an order.",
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
        "pl-2 pr-4 py-2 transition-all duration-300 ease-out",
        "hover:scale-105 hover:bg-[#1ebe57] hover:shadow-xl hover:shadow-black/25",
        "focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2",
        positionClasses,
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      ].join(" ")}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
        <WhatsAppIcon className="h-6 w-6 text-white" />
      </span>
      <span className="max-w-[140px] text-[11px] font-semibold leading-tight sm:max-w-[160px] sm:text-xs">
        {label}
      </span>
    </a>
  );
}
