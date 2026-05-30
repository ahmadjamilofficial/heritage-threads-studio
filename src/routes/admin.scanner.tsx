import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ScanBarcode, ShieldCheck, TriangleAlert } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { AdminFrame, AdminPanel, AdminSecondaryButton } from "@/components/site/AdminFrame";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { advanceSuitFromScan } from "@/lib/suit-tracking-actions";
import {
  formatSuitDateTime,
  normalizeBarcode,
  resolveScannerStation,
  SUIT_STATUS_LABELS,
  type SuitRecord,
} from "@/lib/suit-tracking";

export const Route = createFileRoute("/admin/scanner")({
  validateSearch: (search) => ({
    stage: typeof search.stage === "string" ? search.stage : "",
  }),
  head: () => ({ meta: [{ title: "Scanner Station | Janjua Tailors" }] }),
  component: AdminScannerPage,
});

function AdminScannerPage() {
  const { stage } = Route.useSearch();
  const station = useMemo(() => resolveScannerStation(stage), [stage]);
  const { user, session, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const advanceSuitFn = useServerFn(advanceSuitFromScan);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [barcode, setBarcode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [lastScan, setLastScan] = useState<SuitRecord | null>(null);
  const [flashSuit, setFlashSuit] = useState<SuitRecord | null>(null);

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [effectiveAdmin, loading, nav, user]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [stage, busy, flashSuit]);

  useEffect(() => {
    if (!flashSuit) return;
    const timer = window.setTimeout(() => {
      setFlashSuit(null);
      setBarcode("");
      inputRef.current?.focus();
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [flashSuit]);

  if (loading || !user || !effectiveAdmin) return null;

  const submitScan = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!station) {
      setError("This scanner URL has an invalid stage parameter.");
      return;
    }
    if (!session?.access_token) {
      toast.error("Admin session expired. Sign in again.");
      return;
    }

    const barcodeValue = normalizeBarcode(barcode);
    if (!barcodeValue) return;

    setBusy(true);
    setError("");
    try {
      const result = await advanceSuitFn({
        data: {
          accessToken: session.access_token,
          barcodeValue,
          stage,
        },
      });

      if (!result.ok) {
        setError(result.reason);
        setLastScan(result.suit ?? null);
        setBarcode("");
        window.setTimeout(() => inputRef.current?.focus(), 50);
        return;
      }

      setLastScan(result.suit);
      setFlashSuit(result.suit);
      toast.success(
        `${result.suit.barcode_value} advanced to ${SUIT_STATUS_LABELS[result.suit.current_status]}.`,
      );
    } catch (scanError) {
      setError(scanError instanceof Error ? scanError.message : "Scan failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <AdminFrame
      title={station ? station.title : "Scanner Station"}
      copy={
        station
          ? `${station.action}. Expected previous status: ${SUIT_STATUS_LABELS[station.previous]}.`
          : "Choose a valid scanner station URL."
      }
      userEmail={user.email}
      onSignOut={signOut}
      actions={
        <a
          href="/admin/register"
          className="inline-flex items-center border border-[#e5e5e5] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1a1a1a] transition hover:border-[#1a1a1a]"
        >
          Register Suit
        </a>
      }
    >
      <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
        <AdminPanel title={station ? "Ready for Scan" : "Invalid Station"}>
          <div className="px-4 py-4">
            {station ? (
              <form onSubmit={submitScan} className="space-y-5">
                <div className="border border-[#1a1a1a] bg-white p-4">
                  <label className="block">
                    <span className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6b6560]">
                      <ScanBarcode size={16} strokeWidth={1.6} />
                      Scan barcode
                    </span>
                    <input
                      ref={inputRef}
                      value={barcode}
                      disabled={busy}
                      onChange={(event) => setBarcode(event.target.value)}
                      className="w-full border-0 bg-[#f8f5f0] px-4 py-6 font-mono text-[26px] uppercase tracking-[0.08em] text-[#1a1a1a] outline-none focus:bg-white focus:ring-1 focus:ring-[#1a1a1a]"
                      placeholder="SUIT-00042"
                      autoFocus
                    />
                  </label>
                </div>
                {error ? (
                  <div className="flex items-start gap-2 border border-[rgba(192,57,43,0.25)] bg-[rgba(192,57,43,0.06)] px-4 py-3 text-[12.5px] text-[#c0392b]">
                    <TriangleAlert size={16} strokeWidth={1.6} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </div>
                ) : null}
                <button className="sr-only">Submit scan</button>
              </form>
            ) : (
              <div className="space-y-4 text-[12.5px] text-[#1a1614]">
                <div className="flex items-start gap-2 border border-[rgba(192,57,43,0.25)] bg-[rgba(192,57,43,0.06)] px-4 py-3 text-[#c0392b]">
                  <TriangleAlert size={16} strokeWidth={1.6} className="mt-0.5 shrink-0" />
                  <span>
                    Use `/admin/scanner?stage=shrinking`, `/admin/scanner?stage=finishing`, or
                    `/admin/scanner?stage=ready`.
                  </span>
                </div>
              </div>
            )}
          </div>
        </AdminPanel>

        <div className="space-y-4">
          <AdminPanel title="Station URLs">
            <div className="divide-y divide-[#e5e5e5] text-[12px]">
              <StationLink label="Tailoring Complete" href="/admin/scanner?stage=shrinking" />
              <StationLink label="Shrinking Complete" href="/admin/scanner?stage=finishing" />
              <StationLink label="Finishing Complete" href="/admin/scanner?stage=ready" />
            </div>
          </AdminPanel>

          <AdminPanel title="Last Scan">
            <div className="px-4 py-4 text-[12.5px]">
              {lastScan ? (
                <div className="space-y-3">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#888888]">
                      Suit
                    </div>
                    <div className="mt-1 font-mono text-[16px] font-semibold">
                      {lastScan.barcode_value}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#888888]">
                      Customer
                    </div>
                    <div className="mt-1">{lastScan.customer_name}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#888888]">
                      Status
                    </div>
                    <div className="mt-1">{SUIT_STATUS_LABELS[lastScan.current_status]}</div>
                  </div>
                  <div className="text-[#6b6560]">{formatSuitDateTime(lastScan.updated_at)}</div>
                </div>
              ) : (
                <div className="text-[#6b6560]">No scans yet.</div>
              )}
            </div>
          </AdminPanel>
        </div>
      </div>

      {flashSuit ? (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#0f7a3a] px-6 text-white">
          <div className="max-w-xl text-center">
            <ShieldCheck size={54} strokeWidth={1.5} className="mx-auto mb-5" />
            <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/75">
              Status Confirmed
            </div>
            <div className="mt-3 text-[42px] font-semibold leading-none">
              {flashSuit.customer_name}
            </div>
            <div className="mt-4 font-mono text-[22px]">{flashSuit.barcode_value}</div>
            <div className="mt-3 text-[18px]">{SUIT_STATUS_LABELS[flashSuit.current_status]}</div>
          </div>
        </div>
      ) : null}
    </AdminFrame>
  );
}

function StationLink({ label, href }: { label: string; href: string }) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <span className="font-medium text-[#1a1614]">{label}</span>
      <AdminSecondaryButton type="button" onClick={() => window.location.assign(href)}>
        Open
      </AdminSecondaryButton>
    </div>
  );
}
