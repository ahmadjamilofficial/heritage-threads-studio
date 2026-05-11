import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  AlertCircle,
  CheckCircle2,
  CircleDashed,
  ImagePlus,
  LoaderCircle,
  RotateCcw,
  Trash2,
  Upload,
} from "lucide-react";
import {
  AdminBadge,
  AdminField,
  AdminFrame,
  AdminInput,
  AdminPanel,
  AdminPrimaryButton,
  AdminSecondaryButton,
  AdminSelect,
} from "@/components/site/AdminFrame";
import { Progress } from "@/components/ui/progress";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import {
  BULK_UPLOAD_MAX_FILES,
  uploadBulkProductFile,
  validateUploadFile,
  type BulkUploadSharedMetadata,
  type BulkUploadStatus,
} from "@/lib/admin-bulk-upload";
import { BULK_UPLOAD_CATEGORY_OPTIONS, type SizeGuideCategory } from "@/lib/size-guide";

export const Route = createFileRoute("/admin/bulk-upload")({
  head: () => ({ meta: [{ title: "Bulk Upload | Janjua Tailors" }] }),
  component: AdminBulkUploadPage,
});

type QueueStatus = "queued" | "uploading" | "done" | "error";

type UploadQueueItem = {
  id: string;
  file: File;
  previewUrl: string;
  progress: number;
  status: QueueStatus;
  error: string;
  result?: { productId: string; imageUrl: string };
};

const SIZE_OPTIONS = ["S", "M", "L", "XL"] as const;
const STATUS_OPTIONS: BulkUploadStatus[] = ["Draft", "Published", "Scheduled"];

function AdminBulkUploadPage() {
  const { user, isAdmin, loading, signOut } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const queueRef = useRef<UploadQueueItem[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [queue, setQueue] = useState<UploadQueueItem[]>([]);
  const [metadata, setMetadata] = useState<BulkUploadSharedMetadata>({
    category: "Shalwar Kameez",
    collection: "",
    sizes: ["S", "M", "L", "XL"],
    status: "Draft",
  });

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    if (!loading && !user) nav({ to: "/auth" });
    if (!loading && user && !effectiveAdmin) nav({ to: "/" });
  }, [effectiveAdmin, loading, nav, user]);

  useEffect(() => () => {
    queueRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
  }, []);

  const summary = useMemo(
    () => ({
      queued: queue.filter((item) => item.status === "queued").length,
      uploading: queue.filter((item) => item.status === "uploading").length,
      done: queue.filter((item) => item.status === "done").length,
      failed: queue.filter((item) => item.status === "error").length,
    }),
    [queue],
  );

  const overallProgress = useMemo(() => {
    if (!queue.length) return 0;
    const total = queue.reduce((sum, item) => sum + item.progress, 0);
    return Math.round(total / queue.length);
  }, [queue]);

  if (loading || !user || !effectiveAdmin) return null;

  const updateQueueItem = (id: string, updater: Partial<UploadQueueItem> | ((item: UploadQueueItem) => UploadQueueItem)) => {
    setQueue((current) =>
      current.map((item) => {
        if (item.id !== id) return item;
        return typeof updater === "function" ? updater(item) : { ...item, ...updater };
      }),
    );
  };

  const appendFiles = (fileList: FileList | File[]) => {
    const incoming = Array.from(fileList);

    if (!incoming.length) return;
    if (queueRef.current.length + incoming.length > BULK_UPLOAD_MAX_FILES) {
      toast.error(`A batch can contain up to ${BULK_UPLOAD_MAX_FILES} files.`);
      return;
    }

    const nextItems = incoming.map<UploadQueueItem>((file) => {
      const error = validateUploadFile(file);
      return {
        id: crypto.randomUUID(),
        file,
        previewUrl: URL.createObjectURL(file),
        progress: 0,
        status: error ? "error" : "queued",
        error: error ?? "",
      };
    });

    const invalidCount = nextItems.filter((item) => item.status === "error").length;
    if (invalidCount) {
      toast.error(`${invalidCount} file${invalidCount > 1 ? "s were" : " was"} rejected. Only JPG, PNG, and WEBP under 10MB are allowed.`);
    }

    setQueue((current) => [...current, ...nextItems]);
  };

  const runUpload = async (ids?: string[]) => {
    const targetIds = ids ?? queueRef.current.filter((item) => item.status === "queued").map((item) => item.id);

    if (!targetIds.length) {
      toast.error("There are no queued files to upload.");
      return;
    }

    if (!metadata.sizes.length) {
      toast.error("Select at least one available size.");
      return;
    }

    setIsUploading(true);
    let cursor = 0;

    const workerCount = Math.min(5, targetIds.length);
    const worker = async () => {
      while (cursor < targetIds.length) {
        const currentIndex = cursor;
        cursor += 1;
        const id = targetIds[currentIndex];
        const item = queueRef.current.find((entry) => entry.id === id);

        if (!item) continue;

        updateQueueItem(id, { status: "uploading", progress: Math.max(item.progress, 2), error: "" });

        try {
          const result = await uploadBulkProductFile(item.file, metadata, (progress) => {
            updateQueueItem(id, (entry) => ({ ...entry, progress, status: "uploading" }));
          });

          updateQueueItem(id, (entry) => ({
            ...entry,
            progress: 100,
            status: "done",
            error: "",
            result: { productId: result.productId, imageUrl: result.imageUrl },
          }));
        } catch (error) {
          updateQueueItem(id, (entry) => ({
            ...entry,
            status: "error",
            progress: 0,
            error: error instanceof Error ? error.message : "Upload failed",
          }));
        }
      }
    };

    await Promise.all(Array.from({ length: workerCount }, () => worker()));
    setIsUploading(false);

    const doneCount = queueRef.current.filter((item) => item.status === "done").length;
    const failedCount = queueRef.current.filter((item) => item.status === "error").length;

    if (doneCount && !failedCount && queueRef.current.every((item) => item.status === "done")) {
      toast.success(`${doneCount} products uploaded successfully.`);
      nav({ to: "/admin/products" });
      return;
    }

    if (doneCount) {
      toast.success(`${doneCount} products uploaded.`);
    }
    if (failedCount) {
      toast.error(`${failedCount} upload${failedCount > 1 ? "s" : ""} failed. Retry the affected files.`);
    }
  };

  const clearAll = () => {
    if (isUploading) return;
    queueRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    setQueue([]);
  };

  return (
    <AdminFrame
      title="Bulk Upload"
      copy="Upload large product image batches with shared sizing and publishing metadata, then publish them into the current catalog."
      userEmail={user.email}
      onSignOut={signOut}
      actions={(
        <>
          <AdminSecondaryButton type="button" onClick={() => nav({ to: "/admin/products" })}>
            Back To Products
          </AdminSecondaryButton>
          <AdminPrimaryButton type="button" onClick={() => inputRef.current?.click()}>
            <ImagePlus size={14} strokeWidth={1.8} />
            Add Images
          </AdminPrimaryButton>
        </>
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(event) => {
          appendFiles(event.target.files ?? []);
          event.target.value = "";
        }}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Queued" value={summary.queued} tone="muted" />
        <SummaryCard label="Uploading" value={summary.uploading} tone="info" />
        <SummaryCard label="Done" value={summary.done} tone="success" />
        <SummaryCard label="Failed" value={summary.failed} tone="danger" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <AdminPanel title="Shared Metadata">
          <div className="grid gap-4 px-4 py-4">
            <AdminField label="Category">
              <AdminSelect
                value={metadata.category}
                onChange={(event) => setMetadata((current) => ({ ...current, category: event.target.value as SizeGuideCategory }))}
              >
                {BULK_UPLOAD_CATEGORY_OPTIONS.map((option) => (
                  <option key={option.slug} value={option.label}>
                    {option.label}
                  </option>
                ))}
              </AdminSelect>
            </AdminField>

            <AdminField label="Collection Name">
              <AdminInput
                value={metadata.collection}
                placeholder="Eid 2025"
                onChange={(event) => setMetadata((current) => ({ ...current, collection: event.target.value }))}
              />
            </AdminField>

            <AdminField label="Available Sizes">
              <div className="grid gap-2 rounded-[7px] border border-[#e8e2d9] bg-[#f8f5f0] p-3 sm:grid-cols-2">
                {SIZE_OPTIONS.map((size) => {
                  const checked = metadata.sizes.includes(size);
                  return (
                    <label key={size} className="flex items-center gap-3 text-[12.5px] text-[#1a1614]">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(event) =>
                          setMetadata((current) => ({
                            ...current,
                            sizes: event.target.checked
                              ? [...current.sizes, size]
                              : current.sizes.filter((item) => item !== size),
                          }))
                        }
                      />
                      <span>{size}</span>
                    </label>
                  );
                })}
              </div>
            </AdminField>

            <AdminField label="Status">
              <AdminSelect
                value={metadata.status}
                onChange={(event) => setMetadata((current) => ({ ...current, status: event.target.value as BulkUploadStatus }))}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </AdminSelect>
            </AdminField>
          </div>
        </AdminPanel>

        <AdminPanel title="Upload Queue">
          <div className="space-y-4 px-4 py-4">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              onDragEnter={(event) => {
                event.preventDefault();
                setDragActive(true);
              }}
              onDragOver={(event) => {
                event.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={(event) => {
                event.preventDefault();
                setDragActive(false);
              }}
              onDrop={(event) => {
                event.preventDefault();
                setDragActive(false);
                appendFiles(event.dataTransfer.files);
              }}
              className={`flex min-h-[180px] w-full flex-col items-center justify-center gap-3 border border-dashed px-6 py-10 text-center transition ${
                dragActive
                  ? "border-[#b08a5a] bg-[#fbf8f4]"
                  : "border-[#d8d1c8] bg-white hover:border-[#b08a5a] hover:bg-[#fbf8f4]"
              }`}
            >
              <Upload size={18} strokeWidth={1.8} className="text-[#8b6f42]" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1f1d1a]">
                  Drag and drop product images here
                </div>
                <p className="mt-2 text-sm leading-6 text-[#5b5853]">
                  JPG, PNG, and WEBP accepted. Uploads run 5 files at a time with no artificial selection cap.
                </p>
              </div>
            </button>

            <div>
              <div className="mb-2 flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5d594f]">
                <span>Overall Progress</span>
                <span>{overallProgress}%</span>
              </div>
              <Progress value={overallProgress} className="h-2 bg-[#eee7de] [&>div]:bg-[#b08a5a]" />
            </div>

            <div className="flex flex-wrap gap-2">
              <AdminPrimaryButton type="button" onClick={() => void runUpload()} disabled={isUploading || !queue.length}>
                {isUploading ? <LoaderCircle size={14} className="animate-spin" /> : <Upload size={14} strokeWidth={1.8} />}
                {isUploading ? "Uploading..." : "Start Upload"}
              </AdminPrimaryButton>
              <AdminSecondaryButton type="button" onClick={clearAll} disabled={isUploading || !queue.length}>
                <Trash2 size={14} strokeWidth={1.8} />
                Clear All
              </AdminSecondaryButton>
            </div>

            <div className="max-h-[560px] space-y-3 overflow-y-auto pr-1">
              {queue.length ? queue.map((item) => (
                <div key={item.id} className="grid gap-3 border border-[#e8e2d9] bg-[#fcfaf7] p-3 md:grid-cols-[72px_1fr]">
                  <img src={item.previewUrl} alt={item.file.name} className="h-[72px] w-[72px] border border-[#e8e2d9] object-cover" />
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-[#1a1614]">{item.file.name}</div>
                        <div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#6b6560]">
                          {formatFileSize(item.file.size)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={item.status} />
                        {item.status === "error" ? (
                          <AdminSecondaryButton
                            type="button"
                            className="px-2 py-1 text-[10px]"
                            disabled={isUploading}
                            onClick={() => {
                              updateQueueItem(item.id, { status: "queued", error: "", progress: 0 });
                              void runUpload([item.id]);
                            }}
                          >
                            <RotateCcw size={12} strokeWidth={1.8} />
                            Retry
                          </AdminSecondaryButton>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between text-[11px] text-[#6b6560]">
                        <span>{item.error || statusCopy(item.status)}</span>
                        <span>{item.progress}%</span>
                      </div>
                      <Progress
                        value={item.progress}
                        className={`h-2 bg-[#eee7de] ${item.status === "error" ? "[&>div]:bg-[#c0392b]" : "[&>div]:bg-[#b08a5a]"}`}
                      />
                    </div>
                  </div>
                </div>
              )) : (
                <div className="border border-[#e8e2d9] bg-[#fcfaf7] px-4 py-12 text-center text-sm leading-7 text-[#5b5853]">
                  Add images to start building the batch queue.
                </div>
              )}
            </div>
          </div>
        </AdminPanel>
      </div>
    </AdminFrame>
  );
}

function SummaryCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "muted" | "info" | "success" | "danger";
}) {
  const accent = {
    muted: "#b08a5a",
    info: "#1565c0",
    success: "#2e7d32",
    danger: "#c0392b",
  }[tone];

  return (
    <div className="relative overflow-hidden rounded-[10px] border border-[#e8e2d9] bg-white px-4 py-4">
      <div className="absolute inset-y-0 left-0 w-[3px]" style={{ background: accent }} />
      <div className="text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#6b6560]">{label}</div>
      <div className="mt-2 font-display text-[24px] font-semibold leading-none text-[#1a1614]">{value}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: QueueStatus }) {
  if (status === "done") {
    return (
      <AdminBadge tone="success">
        <CheckCircle2 size={12} strokeWidth={1.8} />
        Done
      </AdminBadge>
    );
  }

  if (status === "uploading") {
    return (
      <AdminBadge tone="info">
        <LoaderCircle size={12} className="animate-spin" />
        Uploading
      </AdminBadge>
    );
  }

  if (status === "error") {
    return (
      <AdminBadge tone="danger">
        <AlertCircle size={12} strokeWidth={1.8} />
        Error
      </AdminBadge>
    );
  }

  return (
    <AdminBadge>
      <CircleDashed size={12} strokeWidth={1.8} />
      Queued
    </AdminBadge>
  );
}

function statusCopy(status: QueueStatus) {
  switch (status) {
    case "queued":
      return "Queued and ready";
    case "uploading":
      return "Uploading to storage and catalog";
    case "done":
      return "Upload completed";
    case "error":
      return "Upload failed";
  }
}

function formatFileSize(size: number) {
  if (size < 1024 * 1024) return `${Math.max(1, Math.round(size / 1024))} KB`;
  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
}
