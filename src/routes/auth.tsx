import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { isPrivilegedAdminEmail, useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign In | Janjua Tailors" }] }),
  component: Auth,
});

function Auth() {
  const { signIn, signUp, user, isAdmin, loading: authLoading } = useAuth();
  const effectiveAdmin = isAdmin || isPrivilegedAdminEmail(user?.email);
  const nav = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) nav({ to: effectiveAdmin ? "/admin" : "/account" });
  }, [authLoading, user, effectiveAdmin, nav]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = mode === "in" ? await signIn(email, password) : await signUp(email, password, name);
    setLoading(false);
    if (res.error) toast.error(res.error);
    else toast.success(mode === "in" ? "Welcome back" : "Account created");
  };

  return (
    <main className="grid min-h-[100dvh] bg-white lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-[#1f1d1a] p-12 text-white lg:flex">
        <Link to="/" className="text-3xl font-medium">Janjua</Link>
        <div>
          <div className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#c7a76b]">House Account</div>
          <h1 className="font-display text-5xl font-semibold uppercase leading-none">A wardrobe, kept.</h1>
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
            Track every garment from cutting table to your door. Save measurements. Repeat orders with a single click.
          </p>
        </div>
        <div className="text-[10px] uppercase tracking-[0.16em] text-white/35">Est. 1978 / GT road, gondawala chowk, Gujranwala</div>
      </div>

      <div className="flex items-center justify-center p-8 md:p-16">
        <form onSubmit={submit} className="w-full max-w-md border border-[#ececec] bg-white p-8">
          <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8b6f42]">{mode === "in" ? "Welcome" : "Create"}</div>
          <h2 className="mb-8 font-display text-4xl font-semibold uppercase text-[#1f1d1a]">{mode === "in" ? "Sign in" : "Open an account"}</h2>

          {mode === "up" && (
            <label className="mb-5 block">
              <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#6a665f]">Full name</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full border-b border-[#d9d9d9] bg-transparent py-3 text-lg text-[#1f1d1a] outline-none focus:border-[#b38a47]" />
            </label>
          )}
          <label className="mb-5 block">
            <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#6a665f]">Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border-b border-[#d9d9d9] bg-transparent py-3 text-lg text-[#1f1d1a] outline-none focus:border-[#b38a47]" />
          </label>
          <label className="mb-8 block">
            <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#6a665f]">Password</span>
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border-b border-[#d9d9d9] bg-transparent py-3 text-lg text-[#1f1d1a] outline-none focus:border-[#b38a47]" />
          </label>

          <button disabled={loading} className="w-full bg-[#1f1d1a] py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white btn-press hover:bg-[#b38a47] disabled:opacity-50">
            {loading ? "Please wait..." : mode === "in" ? "Sign In" : "Create Account"}
          </button>

          <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-6 text-sm text-[#6d675f] underline-gold">
            {mode === "in" ? "New here? Create an account" : "Have an account? Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
