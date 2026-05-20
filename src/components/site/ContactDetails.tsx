import { STORE_CONTACT_ROWS } from "@/lib/store-contact";

type ContactDetailsProps = {
  variant?: "footer" | "card" | "stack";
  className?: string;
};

export function ContactDetails({ variant = "footer", className = "" }: ContactDetailsProps) {
  if (variant === "stack") {
    return (
      <div className={`space-y-4 ${className}`.trim()}>
        {STORE_CONTACT_ROWS.map((row) => (
          <div key={row.label}>
            <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#1a1a1a]">{row.label}</div>
            {row.href ? (
              <a href={row.href} className="mt-1 block text-[12px] leading-[1.6] text-[#555555] transition hover:text-brand">
                {row.value}
              </a>
            ) : (
              <p className="mt-1 text-[12px] leading-[1.6] text-[#555555]">{row.value}</p>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div className={`grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] sm:grid-cols-2 ${className}`.trim()}>
        {STORE_CONTACT_ROWS.map((row) => (
          <div key={row.label} className="bg-white px-4 py-4 sm:px-5 sm:py-5">
            <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand">{row.label}</div>
            {row.href ? (
              <a href={row.href} className="mt-2 block text-[12px] leading-[1.6] text-[#333333] transition hover:text-brand">
                {row.value}
              </a>
            ) : (
              <p className="mt-2 text-[12px] leading-[1.6] text-[#333333]">{row.value}</p>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`space-y-3 ${className}`.trim()}>
      {STORE_CONTACT_ROWS.map((row) => (
        <div key={row.label}>
          <div className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#1a1a1a]">{row.label}</div>
          {row.href ? (
            <a href={row.href} className="mt-1 block text-[11px] leading-[1.55] text-[#666666] transition hover:text-brand">
              {row.value}
            </a>
          ) : (
            <p className="mt-1 text-[11px] leading-[1.55] text-[#666666]">{row.value}</p>
          )}
        </div>
      ))}
    </div>
  );
}
