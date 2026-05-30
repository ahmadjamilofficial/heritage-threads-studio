import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { normalizeBarcode, resolveScannerStation, type SuitRecord } from "@/lib/suit-tracking";

const ADMIN_EMAILS = ["umairfiaz@janjuatailors.com"];
const ADMIN_EMAIL_DOMAINS = ["janjuatailors.com"];

const adminSchema = z.object({
  accessToken: z.string().min(1),
});

const registerSuitSchema = adminSchema.extend({
  customerName: z.string().min(1).max(120),
  customerPhone: z.string().min(3).max(40),
  estimatedCompletion: z.string().optional(),
});

const scanSuitSchema = adminSchema.extend({
  barcodeValue: z.string().min(1).max(80),
  stage: z.string().min(1).max(40),
});

async function assertAdmin(accessToken: string) {
  const { data, error } = await supabaseAdmin.auth.getUser(accessToken);

  if (error || !data.user) {
    throw new Response("Unauthorized", { status: 401 });
  }

  const metadataRole = data.user.app_metadata?.role ?? data.user.user_metadata?.role;
  const metadataRoles = data.user.app_metadata?.roles ?? data.user.user_metadata?.roles;
  if (
    metadataRole === "admin" ||
    (Array.isArray(metadataRoles) && metadataRoles.includes("admin")) ||
    isPrivilegedAdminEmail(data.user.email)
  ) {
    return data.user;
  }

  const { data: role, error: roleError } = await supabaseAdmin
    .from("user_roles")
    .select("role")
    .eq("user_id", data.user.id)
    .eq("role", "admin")
    .maybeSingle();

  if (roleError || !role) {
    throw new Response("Forbidden", { status: 403 });
  }

  return data.user;
}

function isPrivilegedAdminEmail(email?: string | null) {
  const normalized = email?.trim().toLowerCase() ?? "";
  if (!normalized) return false;
  const emailDomain = normalized.split("@")[1] ?? "";
  return ADMIN_EMAILS.includes(normalized) || ADMIN_EMAIL_DOMAINS.includes(emailDomain);
}

function toSuitRecord(value: unknown) {
  return value as SuitRecord;
}

export const registerSuit = createServerFn({ method: "POST" })
  .inputValidator((data) => registerSuitSchema.parse(data))
  .handler(async ({ data }) => {
    await assertAdmin(data.accessToken);

    const { data: suit, error } = await supabaseAdmin
      .from("suits")
      .insert({
        customer_name: data.customerName.trim(),
        customer_phone: data.customerPhone.trim(),
        current_status: "tailoring",
        estimated_completion: data.estimatedCompletion || null,
      })
      .select(
        "id, customer_name, customer_phone, order_date, barcode_value, current_status, estimated_completion, updated_at",
      )
      .single();

    if (error || !suit) {
      throw new Error(error?.message ?? "Suit registration failed.");
    }

    return toSuitRecord(suit);
  });

export const advanceSuitFromScan = createServerFn({ method: "POST" })
  .inputValidator((data) => scanSuitSchema.parse(data))
  .handler(async ({ data }) => {
    await assertAdmin(data.accessToken);

    const station = resolveScannerStation(data.stage);
    if (!station) {
      throw new Response("Invalid scanner stage.", { status: 400 });
    }

    const barcodeValue = normalizeBarcode(data.barcodeValue);
    const { data: suit, error: findError } = await supabaseAdmin
      .from("suits")
      .select(
        "id, customer_name, customer_phone, order_date, barcode_value, current_status, estimated_completion, updated_at",
      )
      .eq("barcode_value", barcodeValue)
      .maybeSingle();

    if (findError) {
      throw new Error(findError.message);
    }

    if (!suit) {
      return {
        ok: false,
        reason: `No suit found for ${barcodeValue}.`,
      } as const;
    }

    if (suit.current_status !== station.previous) {
      return {
        ok: false,
        reason: `${suit.barcode_value} is currently ${suit.current_status.replaceAll("_", " ")}. This station expects ${station.previous.replaceAll("_", " ")}.`,
        suit: toSuitRecord(suit),
      } as const;
    }

    const { data: updated, error: updateError } = await supabaseAdmin
      .from("suits")
      .update({
        current_status: station.target,
        updated_at: new Date().toISOString(),
      })
      .eq("id", suit.id)
      .eq("current_status", station.previous)
      .select(
        "id, customer_name, customer_phone, order_date, barcode_value, current_status, estimated_completion, updated_at",
      )
      .single();

    if (updateError || !updated) {
      throw new Error(updateError?.message ?? "Suit status update failed.");
    }

    return {
      ok: true,
      suit: toSuitRecord(updated),
    } as const;
  });
