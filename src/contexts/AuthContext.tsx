import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { clearRememberedCustomer } from "@/lib/order-store";
import type { User, Session } from "@supabase/supabase-js";

interface AuthCtx {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthCtx | undefined>(undefined);
const ADMIN_EMAILS = ["umairfiaz@janjuatailors.com"];
const ADMIN_EMAIL_DOMAINS = ["janjuatailors.com"];

export function isPrivilegedAdminEmail(email?: string | null) {
  const normalized = email?.trim().toLowerCase() ?? "";
  if (!normalized) return false;
  const emailDomain = normalized.split("@")[1] ?? "";
  return ADMIN_EMAILS.includes(normalized) || ADMIN_EMAIL_DOMAINS.includes(emailDomain);
}

async function resolveAdminStatus(user: User | null) {
  if (!user) return false;
  const email = user.email?.trim().toLowerCase() ?? "";

  const metadataRole = user.app_metadata?.role ?? user.user_metadata?.role;
  const metadataRoles = user.app_metadata?.roles ?? user.user_metadata?.roles;
  if (metadataRole === "admin") return true;
  if (Array.isArray(metadataRoles) && metadataRoles.includes("admin")) return true;
  if (isPrivilegedAdminEmail(email)) return true;

  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .eq("role", "admin")
    .maybeSingle();

  if (error) return false;
  return !!data;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, sess) => {
      setLoading(true);
      setSession(sess);
      setUser(sess?.user ?? null);
      const nextIsAdmin = await resolveAdminStatus(sess?.user ?? null);
      setIsAdmin(nextIsAdmin);
      if (nextIsAdmin) {
        clearRememberedCustomer();
      }
      setLoading(false);
    });
    supabase.auth.getSession().then(async ({ data: { session: s } }) => {
      setSession(s);
      setUser(s?.user ?? null);
      const nextIsAdmin = await resolveAdminStatus(s?.user ?? null);
      setIsAdmin(nextIsAdmin);
      if (nextIsAdmin) {
        clearRememberedCustomer();
      }
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  const signIn: AuthCtx["signIn"] = async (email, password) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return error ? { error: formatAuthError(error) } : {};
    } catch (error) {
      return { error: formatAuthError(error) };
    }
  };
  const signUp: AuthCtx["signUp"] = async (email, password, fullName) => {
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin, data: { full_name: fullName } },
      });
      return error ? { error: formatAuthError(error) } : {};
    } catch (error) {
      return { error: formatAuthError(error) };
    }
  };
  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <Ctx.Provider value={{ user, session, loading, isAdmin, signIn, signUp, signOut }}>
      {children}
    </Ctx.Provider>
  );
}

function formatAuthError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  if (/failed to fetch|network|fetch/i.test(message)) {
    return "Cannot reach the Supabase auth service. Check VITE_SUPABASE_URL and the publishable key, then restart the dev server.";
  }
  return message;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
}
