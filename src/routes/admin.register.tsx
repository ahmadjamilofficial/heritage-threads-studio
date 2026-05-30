import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import JsBarcode from "jsbarcode";
import { CalendarClock, Printer, Shirt } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  AdminField,
  AdminFrame,
  AdminInput,
  AdminPanel,
  AdminPrimaryButton,
  AdminSecondaryButton,
} from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { registerSuit } from "@/lib/suit-tracking-actions";
import {
  formatSuitDate,
  formatSuitDateTime,
  SUIT_STATUS_LABELS,
  type SuitRecord,
} from "@/lib/suit-tracking";

export const Route = createFileRoute("/admin/register")({
  head: () => ({ meta: [{ title: "Register Suit | Janjua Tailors" }] }),
  component: AdminSuitRegisterPage,
});

function AdminSuitRegisterPage() {
  const { user, session, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const registerSuitFn = useServerFn(registerSuit);
  const barcodeRef = useRef<SVGSVGElement | null>(null);
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    estimatedCompletion: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [createdSuit, setCreatedSuit] = useState<SuitRecord | null>(null);
  const [autoPrintPending, setAutoPrintPending] = useState(false);

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [effectiveAdmin, loading, nav, user]);

  useEffect(() => {
    if (!createdSuit?.barcode_value || !barcodeRef.current) return;

    JsBarcode(barcodeRef.current, createdSuit.barcode_value, {
      format: "CODE128",
      width: 2,
      height: 68,
      displayValue: false,
      margin: 0,
    });

    if (!autoPrintPending) return;
    const printTimer = window.setTimeout(() => {
      window.print();
      setAutoPrintPending(false);
    }, 250);

    return () => window.clearTimeout(printTimer);
  }, [autoPrintPending, createdSuit]);

  if (loading || !user || !effectiveAdmin) return null;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!session?.access_token) {
      toast.error("Admin session expired. Sign in again.");
      return;
    }

    setSubmitting(true);
    try {
      const suit = await registerSuitFn({
        data: {
          ...form,
          accessToken: session.access_token,
        },
      });
      setCreatedSuit(suit);
      setAutoPrintPending(true);
      setForm({ customerName: "", customerPhone: "", estimatedCompletion: "" });
      toast.success(`Registered ${suit.barcode_value}.`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Suit registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminFrame
      title="Suit Registration"
      copy="Create a tailoring ticket, generate its barcode, and print the production label."
      userEmail={user.email}
      onSignOut={signOut}
      actions={
        <a
          href="/admin/scanner?stage=shrinking"
          className="inline-flex items-center border border-[#e5e5e5] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1a1a1a] transition hover:border-[#1a1a1a]"
        >
          Scanner
        </a>
      }
    >
      <div className="grid gap-5 xl:grid-cols-[0.82fr_1.18fr]">
        <AdminPanel title="New Suit">
          <form onSubmit={submit} className="grid gap-4 px-4 py-4">
            <AdminField label="Customer Name">
              <AdminInput
                required
                value={form.customerName}
                onChange={(event) =>
                  setForm((current) => ({ ...current, customerName: event.target.value }))
                }
                placeholder="Customer full name"
              />
            </AdminField>
            <AdminField label="Phone Number">
              <AdminInput
                required
                value={form.customerPhone}
                onChange={(event) =>
                  setForm((current) => ({ ...current, customerPhone: event.target.value }))
                }
                placeholder="+92..."
              />
            </AdminField>
            <AdminField label="Estimated Completion">
              <AdminInput
                type="date"
                value={form.estimatedCompletion}
                onChange={(event) =>
                  setForm((current) => ({ ...current, estimatedCompletion: event.target.value }))
                }
              />
            </AdminField>
            <div className="flex flex-wrap gap-2 pt-2">
              <AdminPrimaryButton disabled={submitting}>
                <Shirt size={14} strokeWidth={1.6} />
                {submitting ? "Registering..." : "Register and Print"}
              </AdminPrimaryButton>
              <AdminSecondaryButton
                type="button"
                onClick={() =>
                  setForm({ customerName: "", customerPhone: "", estimatedCompletion: "" })
                }
              >
                Clear
              </AdminSecondaryButton>
            </div>
          </form>
        </AdminPanel>

        <AdminPanel title={createdSuit ? "Printable Barcode Label" : "Label Preview"}>
          <div className="grid gap-5 px-4 py-4 lg:grid-cols-[1fr_220px]">
            <div className="print-label-area border border-[#1a1a1a] bg-white p-5 text-[#1a1a1a]">
              {createdSuit ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4 border-b border-[#1a1a1a] pb-3">
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#666666]">
                        Janjua Tailors
                      </div>
                      <div className="mt-1 text-[20px] font-semibold leading-tight">
                        {createdSuit.customer_name}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#666666]">
                        Suit ID
                      </div>
                      <div className="mt-1 font-mono text-[16px] font-semibold">
                        {createdSuit.barcode_value}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-[11px]">
                    <LabelFact label="Order Date" value={formatSuitDate(createdSuit.order_date)} />
                    <LabelFact
                      label="Status"
                      value={SUIT_STATUS_LABELS[createdSuit.current_status]}
                    />
                    <LabelFact label="Phone" value={createdSuit.customer_phone} />
                    <LabelFact
                      label="Estimated"
                      value={formatSuitDate(createdSuit.estimated_completion)}
                    />
                  </div>
                  <div className="pt-2">
                    <svg
                      ref={barcodeRef}
                      className="h-[74px] w-full"
                      aria-label={createdSuit.barcode_value}
                    />
                    <div className="mt-1 text-center font-mono text-[13px] font-semibold tracking-[0.08em]">
                      {createdSuit.barcode_value}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex min-h-[250px] items-center justify-center text-center text-[12px] text-[#6b6560]">
                  The registered suit label will appear here before the print dialog opens.
                </div>
              )}
            </div>

            <div className="print-hidden space-y-3 text-[12.5px] text-[#1a1614]">
              <div className="border border-[#e5e5e5] bg-[#f8f5f0] p-3">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em]">
                  <CalendarClock size={14} strokeWidth={1.6} />
                  Last label
                </div>
                <div className="mt-2 text-[#6b6560]">
                  {createdSuit
                    ? formatSuitDateTime(createdSuit.updated_at)
                    : "No suit registered yet."}
                </div>
              </div>
              <AdminSecondaryButton
                type="button"
                className="w-full justify-center"
                disabled={!createdSuit}
                onClick={() => window.print()}
              >
                <Printer size={14} strokeWidth={1.6} />
                Print Label
              </AdminSecondaryButton>
            </div>
          </div>
        </AdminPanel>
      </div>
    </AdminFrame>
  );
}

function LabelFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#666666]">{label}</div>
      <div className="mt-0.5 truncate font-medium">{value}</div>
    </div>
  );
}
