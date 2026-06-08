import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Scissors } from "lucide-react";
import { toast } from "sonner";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import { SeoJsonLd } from "@/components/site/SeoJsonLd";
import { useAuth } from "@/contexts/AuthContext";
import { CITIES } from "@/lib/constants";
import {
  createEmptyMeasurementProfile,
  formatMeasurementSummary,
  MEASUREMENT_FIELDS,
  measurementProfileHasValues,
  readStoredMeasurements,
  TAILORING_BUTTON_OPTIONS,
  TAILORING_COLLAR_OPTIONS,
  TAILORING_COLOR_OPTIONS,
  TAILORING_GARMENT_TYPES,
  TAILORING_POCKET_OPTIONS,
  TAILORING_SLEEVE_OPTIONS,
  type MeasurementProfile,
} from "@/lib/measurements";
import {
  appendStoredOrder,
  buildOrderNumber,
  clearRememberedCustomer,
  readStoredCustomerProfile,
  rememberCustomerInBrowser,
} from "@/lib/order-store";
import { buildCanonicalLink, buildSeoMeta, buildServiceSchema } from "@/lib/seo";

const STEPS = ["Color", "Pockets", "Collar", "Sleeves", "Buttons", "Measurements", "Book"] as const;

export const Route = createFileRoute("/tailor-your-own")({
  head: () => ({
    meta: buildSeoMeta({
      title: "Custom Tailoring Suits in Gujranwala",
      description:
        "Design your own garment with Janjua Tailors for custom suits, measurements, styling choices, and tailoring bookings in Gujranwala.",
      path: "/tailor-your-own",
    }),
    links: [...(buildCanonicalLink("/tailor-your-own") ? [buildCanonicalLink("/tailor-your-own")!] : [])],
  }),
  component: TailorYourOwnPage,
});

function TailorYourOwnPage() {
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [rememberInBrowser, setRememberInBrowser] = useState(true);
  const [garmentType, setGarmentType] = useState<string>(TAILORING_GARMENT_TYPES[0]);
  const [selectedColor, setSelectedColor] = useState<string>(TAILORING_COLOR_OPTIONS[0]);
  const [customColor, setCustomColor] = useState("");
  const [pockets, setPockets] = useState<string>(TAILORING_POCKET_OPTIONS[1]);
  const [collar, setCollar] = useState<string>(TAILORING_COLLAR_OPTIONS[0]);
  const [sleeves, setSleeves] = useState<string>(TAILORING_SLEEVE_OPTIONS[0]);
  const [buttons, setButtons] = useState<string>(TAILORING_BUTTON_OPTIONS[0]);
  const [measurementProfile, setMeasurementProfile] = useState<MeasurementProfile>(createEmptyMeasurementProfile());
  const [form, setForm] = useState({
    customerName: "",
    customerEmail: user?.email ?? "",
    customerPhone: "",
    shippingAddress: "",
    city: CITIES[0],
    appointmentDate: "",
    eventDate: "",
    notes: "",
  });

  useEffect(() => {
    const profile = readStoredCustomerProfile();
    const savedMeasurements = readStoredMeasurements();
    const garmentFromQuery =
      typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("garment") ?? "";
    if (garmentFromQuery) {
      setGarmentType(garmentFromQuery);
    }
    setMeasurementProfile(savedMeasurements ?? createEmptyMeasurementProfile());
    setForm((current) => ({
      ...current,
      customerName: profile?.customerName ?? current.customerName,
      customerEmail: user?.email ?? profile?.customerEmail ?? current.customerEmail,
      customerPhone: profile?.customerPhone ?? current.customerPhone,
      shippingAddress: profile?.shippingAddress ?? current.shippingAddress,
      city: profile?.city ?? current.city,
    }));
  }, [user?.email]);

  const finalColor = customColor.trim() || selectedColor;
  const canBook = Boolean(
    garmentType.trim() &&
      finalColor.trim() &&
      pockets.trim() &&
      collar.trim() &&
      sleeves.trim() &&
      buttons.trim() &&
      form.customerName &&
      form.customerEmail &&
      form.customerPhone &&
      form.shippingAddress &&
      form.appointmentDate,
  );

  const summaryRows = useMemo(
    () => [
      { label: "Garment", value: garmentType },
      { label: "Color", value: finalColor },
      { label: "Pockets", value: pockets },
      { label: "Collar", value: collar },
      { label: "Sleeves", value: sleeves },
      { label: "Buttons", value: buttons },
      { label: "Measurements", value: formatMeasurementSummary(measurementProfile) },
    ],
    [buttons, collar, finalColor, garmentType, measurementProfile, pockets, sleeves],
  );

  const submitBooking = (event: React.FormEvent) => {
    event.preventDefault();
    if (!canBook) {
      toast.error("Complete the booking details first.");
      return;
    }

    setSubmitting(true);
    const orderNumber = buildOrderNumber();
    const browserAccessKey = rememberInBrowser
      ? rememberCustomerInBrowser({
          customerName: form.customerName,
          customerEmail: form.customerEmail,
          customerPhone: form.customerPhone,
          shippingAddress: form.shippingAddress,
          city: form.city,
        })
      : "";

    if (!rememberInBrowser) {
      clearRememberedCustomer();
    }

    appendStoredOrder({
      id: crypto.randomUUID(),
      orderNumber,
      customerName: form.customerName,
      customerEmail: form.customerEmail,
      customerPhone: form.customerPhone,
      shippingAddress: form.shippingAddress,
      city: form.city,
      notes: form.notes,
      subtotal: 0,
      shipping: 0,
      total: 0,
      browserAccessKey: browserAccessKey || undefined,
      orderType: "custom-tailoring",
      garmentType,
      measurementProfile,
      tailoringSelections: {
        garmentType,
        color: finalColor,
        pockets,
        collar,
        sleeves,
        buttons,
        appointmentDate: form.appointmentDate,
        eventDate: form.eventDate || undefined,
      },
      phase: "placed",
      createdAt: new Date().toISOString(),
      items: [
        {
          id: crypto.randomUUID(),
          productId: `custom-${garmentType.toLowerCase().replaceAll(" ", "-")}`,
          productName: `${garmentType} - Tailor Your Own`,
          quantity: 1,
          unitPrice: 0,
          size: measurementProfileHasValues(measurementProfile) ? "Custom measurements attached" : "Measurements pending confirmation",
          color: finalColor,
          customization: [pockets, collar, sleeves, buttons, form.notes].filter(Boolean).join(" / "),
          kind: "custom-tailoring",
        },
      ],
    });

    setSubmitting(false);
    toast.success(`Tailoring request ${orderNumber} created`);
    window.location.assign(
      `/order/${encodeURIComponent(orderNumber)}${browserAccessKey ? `?key=${encodeURIComponent(browserAccessKey)}` : ""}`,
    );
  };

  return (
    <PageShell>
      <SeoJsonLd
        data={buildServiceSchema({
          name: "Custom tailoring suits and garments in Gujranwala",
          description:
            "Design and book custom suits, formalwear, and made-to-measure garments with Janjua Tailors in Gujranwala.",
          path: "/tailor-your-own",
        })}
      />
      <PageHero
        eyebrow="Custom Tailoring"
        title="Build your own garment step by step"
        copy="Choose the look, attach measurements, book the order, and receive a trackable order ID for atelier progress."
        actions={(
          <>
            <Link
              to="/measurements"
              className="inline-flex items-center justify-center rounded-full border border-ink bg-ink px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-ivory transition hover:bg-clay hover:border-clay hover:text-ink"
            >
              Open measurements page
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-ink transition hover:border-clay hover:text-clay"
            >
              Back to shop
            </Link>
          </>
        )}
      />

      <section className="mx-auto grid max-w-[1320px] gap-6 px-4 py-8 md:px-8 lg:grid-cols-[0.72fr_1.28fr]">
        <SectionCard title="Tailoring summary" copy="This custom flow is separate from the standard catalog checkout. The atelier reviews the order after booking and final pricing is confirmed manually.">
          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-stone">Garment type</label>
              <select
                value={garmentType}
                onChange={(event) => setGarmentType(event.target.value)}
                className="w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay"
              >
                {TAILORING_GARMENT_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-2">
              {STEPS.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setStep(index)}
                  className={`flex items-center justify-between rounded-[1rem] border px-4 py-3 text-left text-sm transition ${
                    step === index ? "border-ink bg-ink text-ivory" : "border-border bg-parchment text-ink hover:border-clay"
                  }`}
                >
                  <span>{String(index + 1).padStart(2, "0")} {label}</span>
                  {step > index ? <Check size={16} strokeWidth={1.8} /> : null}
                </button>
              ))}
            </div>

            <div className="rounded-[1.1rem] border border-border/80 bg-parchment px-4 py-4">
              <div className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-clay">
                <Scissors size={14} strokeWidth={1.7} />
                Live summary
              </div>
              <div className="space-y-2 text-sm text-ink">
                {summaryRows.map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-3">
                    <span className="text-stone">{row.label}</span>
                    <span className="max-w-[65%] text-right">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title={`${String(step + 1).padStart(2, "0")} ${STEPS[step]}`} copy="Move through the steps in order, or jump from the summary rail on the left if you need to revise a selection.">
          <form onSubmit={submitBooking} className="space-y-6">
            {step === 0 ? (
              <OptionStep description="Choose the base shade for the garment." options={TAILORING_COLOR_OPTIONS} value={selectedColor} onChange={setSelectedColor}>
                <label className="block">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-stone">Custom color note</span>
                  <input
                    value={customColor}
                    onChange={(event) => setCustomColor(event.target.value)}
                    placeholder="Midnight blue, champagne beige, off-white, etc."
                    className="w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay"
                  />
                </label>
              </OptionStep>
            ) : null}

            {step === 1 ? <OptionStep description="Set the pocket structure before collar and finishing." options={TAILORING_POCKET_OPTIONS} value={pockets} onChange={setPockets} /> : null}
            {step === 2 ? <OptionStep description="Choose the collar language that suits the silhouette." options={TAILORING_COLLAR_OPTIONS} value={collar} onChange={setCollar} /> : null}
            {step === 3 ? <OptionStep description="Select the sleeve style and cuff direction." options={TAILORING_SLEEVE_OPTIONS} value={sleeves} onChange={setSleeves} /> : null}
            {step === 4 ? <OptionStep description="Finish the front closure with the button treatment." options={TAILORING_BUTTON_OPTIONS} value={buttons} onChange={setButtons} /> : null}

            {step === 5 ? (
              <div className="space-y-5">
                <div className="rounded-[1rem] border border-border/80 bg-parchment px-4 py-4 text-sm leading-7 text-stone">
                  Use the separate measurements page for repeat saving, or enter and refine values here just for this tailoring request.
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {MEASUREMENT_FIELDS.map((field) => (
                    <label key={field.key} className="block">
                      <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-stone">{field.label}</span>
                      <input
                        value={measurementProfile[field.key]}
                        onChange={(event) => setMeasurementProfile({ ...measurementProfile, [field.key]: event.target.value })}
                        placeholder={field.placeholder}
                        className="w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay"
                      />
                    </label>
                  ))}
                </div>
                <label className="block">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-stone">Measurement notes</span>
                  <textarea
                    value={measurementProfile.notes}
                    onChange={(event) => setMeasurementProfile({ ...measurementProfile, notes: event.target.value })}
                    placeholder="Reference garment notes, drop preference, preferred ease, posture observations, or cutter instructions."
                    className="min-h-28 w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay"
                  />
                </label>
              </div>
            ) : null}

            {step === 6 ? (
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Full name">
                  <input value={form.customerName} onChange={(event) => setForm({ ...form, customerName: event.target.value })} className="w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay" />
                </Field>
                <Field label="Email">
                  <input type="email" value={form.customerEmail} onChange={(event) => setForm({ ...form, customerEmail: event.target.value })} className="w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay" />
                </Field>
                <Field label="Phone">
                  <input value={form.customerPhone} onChange={(event) => setForm({ ...form, customerPhone: event.target.value })} className="w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay" />
                </Field>
                <Field label="City">
                  <select value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} className="w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay">
                    {CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Preferred booking date">
                  <input type="date" value={form.appointmentDate} onChange={(event) => setForm({ ...form, appointmentDate: event.target.value })} className="w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay" />
                </Field>
                <Field label="Event date">
                  <input type="date" value={form.eventDate} onChange={(event) => setForm({ ...form, eventDate: event.target.value })} className="w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay" />
                </Field>
                <Field label="Shipping address" className="md:col-span-2">
                  <textarea value={form.shippingAddress} onChange={(event) => setForm({ ...form, shippingAddress: event.target.value })} className="min-h-28 w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay" />
                </Field>
                <Field label="Booking notes" className="md:col-span-2">
                  <textarea value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} className="min-h-28 w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay" />
                </Field>
                <label className="md:col-span-2 flex items-start gap-3 rounded-[1rem] border border-border/80 bg-parchment px-4 py-4 text-sm text-stone">
                  <input type="checkbox" checked={rememberInBrowser} onChange={(event) => setRememberInBrowser(event.target.checked)} className="mt-1 size-4 accent-[#1f1d1a]" />
                  <span>Remember my client details and attach a local browser key so I can reopen this tailoring order later without re-entering everything.</span>
                </label>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <button
                type="button"
                onClick={() => setStep((current) => Math.max(0, current - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-ink transition hover:border-clay hover:text-clay disabled:opacity-40"
              >
                <ArrowLeft size={14} strokeWidth={1.7} />
                Previous
              </button>

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((current) => Math.min(STEPS.length - 1, current + 1))}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-ivory transition hover:bg-clay hover:text-ink"
                >
                  Next
                  <ArrowRight size={14} strokeWidth={1.7} />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!canBook || submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-ivory transition hover:bg-clay hover:text-ink disabled:opacity-50"
                >
                  {submitting ? "Booking..." : "Book and generate order ID"}
                </button>
              )}
            </div>
          </form>
        </SectionCard>
      </section>
    </PageShell>
  );
}

function OptionStep({
  description,
  options,
  value,
  onChange,
  children,
}: {
  description: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-5">
      <p className="rounded-[1rem] border border-border/80 bg-parchment px-4 py-4 text-sm leading-7 text-stone">{description}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`rounded-[1rem] border px-4 py-4 text-left text-sm transition ${
              value === option ? "border-ink bg-ink text-ivory" : "border-border bg-white text-ink hover:border-clay"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={className}>
      <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-stone">{label}</span>
      {children}
    </label>
  );
}
