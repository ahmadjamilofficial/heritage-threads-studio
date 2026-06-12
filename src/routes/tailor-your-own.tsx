import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { SeoJsonLd } from "@/components/site/SeoJsonLd";
import { useAuth } from "@/contexts/AuthContext";
import { CITIES } from "@/lib/constants";
import {
  createEmptyMeasurementProfile,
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
  readStoredCustomerProfile,
  rememberCustomerInBrowser,
} from "@/lib/order-store";
import { buildCanonicalLink, buildSeoMeta, buildServiceSchema } from "@/lib/seo";

export const Route = createFileRoute("/tailor-your-own")({
  head: () => ({
    meta: buildSeoMeta({
      title: "Custom Tailoring Suits in Gujranwala",
      description:
        "Design your own garment with Janjua Tailors — choose style, attach measurements, and book a tailoring appointment in minutes.",
      path: "/tailor-your-own",
    }),
    links: [...(buildCanonicalLink("/tailor-your-own") ? [buildCanonicalLink("/tailor-your-own")!] : [])],
  }),
  component: TailorYourOwnPage,
});

type Step = {
  key: string;
  title: string;
  subtitle: string;
};

const STEPS: Step[] = [
  { key: "garment", title: "What are we tailoring?", subtitle: "Pick the garment to begin." },
  { key: "color", title: "Choose a base color", subtitle: "Or add a custom shade in the note." },
  { key: "details", title: "Style details", subtitle: "Pockets, collar, sleeves, buttons." },
  { key: "measurements", title: "Measurements (optional)", subtitle: "Skip if you'd like us to take them at your appointment." },
  { key: "contact", title: "Your details", subtitle: "We'll confirm your booking by phone." },
];

function TailorYourOwnPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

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
    city: "",
    country: "Pakistan",
    appointmentDate: "",
    notes: "",
  });

  useEffect(() => {
    const profile = readStoredCustomerProfile();
    const saved = readStoredMeasurements();
    const garmentFromQuery =
      typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("garment") ?? "";
    if (garmentFromQuery) setGarmentType(garmentFromQuery);
    setMeasurementProfile(saved ?? createEmptyMeasurementProfile());
    setForm((c) => ({
      ...c,
      customerName: profile?.customerName ?? c.customerName,
      customerEmail: user?.email ?? profile?.customerEmail ?? c.customerEmail,
      customerPhone: profile?.customerPhone ?? c.customerPhone,
      city: profile?.city ?? c.city,
    }));
  }, [user?.email]);

  const finalColor = customColor.trim() || selectedColor;
  const isLast = step === STEPS.length - 1;
  const canSubmit = useMemo(
    () => Boolean(form.customerName && form.customerPhone && form.appointmentDate),
    [form.customerName, form.customerPhone, form.appointmentDate],
  );

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const prev = () => setStep((s) => Math.max(0, s - 1));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) {
      toast.error("Please fill in your name, phone, and appointment date.");
      return;
    }
    setSubmitting(true);
    const orderNumber = buildOrderNumber();
    const browserAccessKey = rememberCustomerInBrowser({
      customerName: form.customerName,
      customerEmail: form.customerEmail,
      customerPhone: form.customerPhone,
      shippingAddress: form.shippingAddress,
      city: [form.city, form.country].filter(Boolean).join(", "),
    });

    appendStoredOrder({
      id: crypto.randomUUID(),
      orderNumber,
      customerName: form.customerName,
      customerEmail: form.customerEmail,
      customerPhone: form.customerPhone,
      shippingAddress: form.shippingAddress,
      city: [form.city, form.country].filter(Boolean).join(", "),
      notes: form.notes,
      subtotal: 0,
      shipping: 0,
      total: 0,
      browserAccessKey,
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
          size: measurementProfileHasValues(measurementProfile) ? "Custom measurements attached" : "Measurements at appointment",
          color: finalColor,
          customization: [pockets, collar, sleeves, buttons, form.notes].filter(Boolean).join(" / "),
          kind: "custom-tailoring",
        },
      ],
    });

    setSubmitting(false);
    toast.success(`Tailoring request ${orderNumber} created`);
    window.location.assign(`/order/${encodeURIComponent(orderNumber)}?key=${encodeURIComponent(browserAccessKey)}`);
  };

  return (
    <div className="fixed inset-0 z-[100] flex h-[100dvh] w-screen flex-col bg-white text-[#1a1a1a]">
      <SeoJsonLd
        data={buildServiceSchema({
          name: "Custom tailoring in Gujranwala",
          description: "Design and book custom suits and garments with Janjua Tailors.",
          path: "/tailor-your-own",
        })}
      />

      {/* Top bar with back button */}
      <header className="flex items-center justify-between px-5 py-4 md:px-10">
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.18em] text-[#1a1a1a] transition hover:opacity-60"
        >
          <ArrowLeft size={16} strokeWidth={1.8} />
          Go back
        </button>
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#999]">
          Step {step + 1} / {STEPS.length}
        </span>
      </header>

      {/* Progress bar */}
      <div className="h-[2px] w-full bg-[#f1f1f1]">
        <div
          className="h-full bg-[#1a1a1a] transition-all duration-500 ease-out"
          style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
        />
      </div>

      {/* Body */}
      <form onSubmit={submit} className="flex flex-1 flex-col overflow-y-auto px-5 md:px-10">
        <div className="mx-auto w-full max-w-[720px] flex-1 py-10 md:py-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#cc0000]">Tailor your own</p>
          <h1 className="mt-3 text-[28px] font-medium leading-tight tracking-tight md:text-[40px]">
            {STEPS[step].title}
          </h1>
          <p className="mt-3 text-[14px] leading-[1.7] text-[#666]">{STEPS[step].subtitle}</p>

          <div className="mt-10">
            {step === 0 ? (
              <OptionGrid options={[...TAILORING_GARMENT_TYPES]} value={garmentType} onChange={setGarmentType} />
            ) : null}

            {step === 1 ? (
              <div className="space-y-6">
                <OptionGrid options={[...TAILORING_COLOR_OPTIONS]} value={selectedColor} onChange={setSelectedColor} />
                <label className="block">
                  <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#999]">
                    Custom color (optional)
                  </span>
                  <input
                    value={customColor}
                    onChange={(e) => setCustomColor(e.target.value)}
                    placeholder="Midnight blue, champagne, off-white…"
                    className="w-full border-b border-[#e5e5e5] bg-transparent py-3 text-[15px] outline-none transition focus:border-[#1a1a1a]"
                  />
                </label>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-8">
                <DetailGroup label="Pockets" options={[...TAILORING_POCKET_OPTIONS]} value={pockets} onChange={setPockets} />
                <DetailGroup label="Collar" options={[...TAILORING_COLLAR_OPTIONS]} value={collar} onChange={setCollar} />
                <DetailGroup label="Sleeves" options={[...TAILORING_SLEEVE_OPTIONS]} value={sleeves} onChange={setSleeves} />
                <DetailGroup label="Buttons" options={[...TAILORING_BUTTON_OPTIONS]} value={buttons} onChange={setButtons} />
              </div>
            ) : null}

            {step === 3 ? (
              <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
                {MEASUREMENT_FIELDS.map((field) => (
                  <label key={field.key} className="block">
                    <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.18em] text-[#999]">
                      {field.label}
                    </span>
                    <input
                      value={measurementProfile[field.key]}
                      onChange={(e) =>
                        setMeasurementProfile({ ...measurementProfile, [field.key]: e.target.value })
                      }
                      placeholder={field.placeholder}
                      className="w-full border-b border-[#e5e5e5] bg-transparent py-2 text-[15px] outline-none transition focus:border-[#1a1a1a]"
                    />
                  </label>
                ))}
              </div>
            ) : null}

            {step === 4 ? (
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="Full name *">
                  <input
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                    className="w-full border-b border-[#e5e5e5] bg-transparent py-3 text-[15px] outline-none focus:border-[#1a1a1a]"
                  />
                </Field>
                <Field label="Phone *">
                  <input
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                    className="w-full border-b border-[#e5e5e5] bg-transparent py-3 text-[15px] outline-none focus:border-[#1a1a1a]"
                  />
                </Field>
                <Field label="Email">
                  <input
                    type="email"
                    value={form.customerEmail}
                    onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                    className="w-full border-b border-[#e5e5e5] bg-transparent py-3 text-[15px] outline-none focus:border-[#1a1a1a]"
                  />
                </Field>
                <Field label="Shipping address" className="md:col-span-2">
                  <input
                    value={form.shippingAddress}
                    onChange={(e) => setForm({ ...form, shippingAddress: e.target.value })}
                    placeholder="House / street / area"
                    className="w-full border-b border-[#e5e5e5] bg-transparent py-3 text-[15px] outline-none focus:border-[#1a1a1a]"
                  />
                </Field>
                <Field label="City">
                  <input
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Any city — e.g. Lahore, Dubai, London"
                    className="w-full border-b border-[#e5e5e5] bg-transparent py-3 text-[15px] outline-none focus:border-[#1a1a1a]"
                  />
                </Field>
                <Field label="Country">
                  <input
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    placeholder="Pakistan or overseas"
                    className="w-full border-b border-[#e5e5e5] bg-transparent py-3 text-[15px] outline-none focus:border-[#1a1a1a]"
                  />
                </Field>
                <Field label="Appointment date *" className="md:col-span-2">
                  <input
                    type="date"
                    value={form.appointmentDate}
                    onChange={(e) => setForm({ ...form, appointmentDate: e.target.value })}
                    className="w-full border-b border-[#e5e5e5] bg-transparent py-3 text-[15px] outline-none focus:border-[#1a1a1a]"
                  />
                </Field>
                <Field label="Notes" className="md:col-span-2">
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Reference garments, event date, preferences…"
                    className="min-h-[100px] w-full border-b border-[#e5e5e5] bg-transparent py-3 text-[15px] outline-none focus:border-[#1a1a1a]"
                  />
                </Field>

                <div className="md:col-span-2 mt-4 rounded-lg border border-[#eee] bg-[#fafafa] p-5 text-[13px] leading-[1.7] text-[#555]">
                  <p className="font-medium text-[#1a1a1a]">Booking summary</p>
                  <ul className="mt-2 space-y-1">
                    <li><span className="text-[#999]">Garment:</span> {garmentType}</li>
                    <li><span className="text-[#999]">Color:</span> {finalColor}</li>
                    <li><span className="text-[#999]">Style:</span> {pockets} · {collar} · {sleeves} · {buttons}</li>
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Footer nav */}
        <div className="sticky bottom-0 flex items-center justify-between gap-4 border-t border-[#eee] bg-white px-5 py-4 md:px-10">
          <button
            type="button"
            onClick={prev}
            disabled={step === 0}
            className="text-[12px] font-medium uppercase tracking-[0.18em] text-[#999] transition hover:text-[#1a1a1a] disabled:opacity-30"
          >
            Back
          </button>
          {isLast ? (
            <button
              type="submit"
              disabled={submitting || !canSubmit}
              className="inline-flex items-center gap-2 bg-[#1a1a1a] px-8 py-4 text-[12px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#cc0000] disabled:opacity-40"
            >
              <Check size={16} strokeWidth={1.8} />
              {submitting ? "Submitting…" : "Book tailoring"}
            </button>
          ) : (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center gap-2 bg-[#1a1a1a] px-8 py-4 text-[12px] font-medium uppercase tracking-[0.18em] text-white transition hover:bg-[#cc0000]"
            >
              Continue
              <ArrowRight size={16} strokeWidth={1.8} />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function OptionGrid({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`group relative flex items-center justify-between rounded-md border px-5 py-5 text-left text-[14px] transition ${
              active
                ? "border-[#1a1a1a] bg-[#1a1a1a] text-white"
                : "border-[#e5e5e5] bg-white text-[#1a1a1a] hover:border-[#1a1a1a]"
            }`}
          >
            <span>{opt}</span>
            {active ? <Check size={16} strokeWidth={2} /> : null}
          </button>
        );
      })}
    </div>
  );
}

function DetailGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#999]">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onChange(opt)}
              className={`rounded-full border px-4 py-2 text-[12px] transition ${
                active
                  ? "border-[#1a1a1a] bg-[#1a1a1a] text-white"
                  : "border-[#e5e5e5] text-[#1a1a1a] hover:border-[#1a1a1a]"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.2em] text-[#999]">{label}</span>
      {children}
    </label>
  );
}
