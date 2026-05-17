import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Ruler, Save } from "lucide-react";
import { toast } from "sonner";
import { PageHero, PageShell, SectionCard } from "@/components/site/PageShell";
import {
  createEmptyMeasurementProfile,
  formatMeasurementSummary,
  MEASUREMENT_FIELDS,
  readStoredMeasurements,
  writeStoredMeasurements,
} from "@/lib/measurements";

export const Route = createFileRoute("/measurements")({
  head: () => ({ meta: [{ title: "Measurements | Janjua Tailors" }] }),
  component: MeasurementsPage,
});

function MeasurementsPage() {
  const [profile, setProfile] = useState(createEmptyMeasurementProfile());

  useEffect(() => {
    setProfile(readStoredMeasurements() ?? createEmptyMeasurementProfile());
  }, []);

  const saveProfile = (event: React.FormEvent) => {
    event.preventDefault();
    writeStoredMeasurements(profile);
    toast.success("Measurements saved to this browser.");
  };

  return (
    <PageShell>
      <PageHero
        eyebrow="Measurements"
        title="Save your body measurements once"
        copy="Keep a reusable measurement profile for standard purchases and custom tailoring orders. All values are in inches."
        actions={(
          <>
            <Link
              to="/tailor-your-own"
              className="inline-flex items-center justify-center rounded-full border border-ink bg-ink px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-ivory transition hover:bg-clay hover:border-clay hover:text-ink"
            >
              Tailor your own
            </Link>
            <Link
              to="/checkout"
              className="inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-ink transition hover:border-clay hover:text-clay"
            >
              Return to checkout
            </Link>
          </>
        )}
      />

      <section className="mx-auto grid max-w-[1280px] gap-6 px-4 py-8 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <SectionCard title="Measurement profile" copy="Enter the measurements you already know. Leave the rest blank and add notes if the atelier still needs to confirm something.">
          <form onSubmit={saveProfile} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {MEASUREMENT_FIELDS.map((field) => (
                <label key={field.key} className="block">
                  <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-stone">{field.label}</span>
                  <input
                    value={profile[field.key]}
                    onChange={(event) => setProfile({ ...profile, [field.key]: event.target.value })}
                    placeholder={field.placeholder}
                    className="w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay"
                  />
                </label>
              ))}
            </div>

            <label className="block">
              <span className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-stone">Notes</span>
              <textarea
                value={profile.notes}
                onChange={(event) => setProfile({ ...profile, notes: event.target.value })}
                placeholder="Posture note, preferred ease, reference garment notes, cuff preference, or anything the cutter should know."
                className="min-h-28 w-full rounded-[0.95rem] border border-border bg-parchment px-4 py-3 text-sm outline-none focus:border-clay"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-[10px] uppercase tracking-[0.2em] text-ivory transition hover:bg-clay hover:text-ink"
            >
              <Save size={14} strokeWidth={1.7} />
              Save measurements
            </button>
          </form>
        </SectionCard>

        <SectionCard title="How this is used" copy="Saved measurements are attached to checkout orders and can be pulled straight into the custom tailoring journey.">
          <div className="space-y-4 text-sm leading-7 text-stone">
            <div className="rounded-[1.1rem] border border-border/80 bg-parchment px-4 py-4 text-ink">
              <div className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-clay">
                <Ruler size={14} strokeWidth={1.6} />
                Saved summary
              </div>
              <p>{formatMeasurementSummary(profile)}</p>
            </div>
            <p>Ready-made orders can still use standard sizes. This page simply gives clients a separate place to store their exact body profile.</p>
            <p>Custom tailoring orders will carry these measurements directly into the order record and the status tracker.</p>
          </div>
        </SectionCard>
      </section>
    </PageShell>
  );
}
