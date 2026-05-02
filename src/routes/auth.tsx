import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign In — Janjua Tailors" }] }),
  component: Auth,
});

function Auth() {
  const { signIn, signUp, user, isAdmin } = useAuth();
  const nav = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) nav({ to: isAdmin ? "/admin" : "/" });
  }, [user, isAdmin, nav]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = mode === "in" ? await signIn(email, password) : await signUp(email, password, name);
    setLoading(false);
    if (res.error) toast.error(res.error);
    else toast.success(mode === "in" ? "Welcome back" : "Account created");
  };

  return (
    <main className="min-h-[100dvh] grid lg:grid-cols-2 bg-parchment">
      <div className="hidden lg:flex bg-ink text-ivory p-16 flex-col justify-between grain">
        <Link to="/" className="font-display text-3xl">Janjua</Link>
        <div>
          <div className="eyebrow text-gold-soft mb-4">House Account</div>
          <h1 className="display-lg italic-display">A wardrobe, kept.</h1>
          <p className="font-serif-jt text-ivory/55 mt-6 max-w-sm leading-relaxed">
            Track every garment from cutting table to your door. Save measurements. Repeat orders with a single click.
          </p>
        </div>
        <div className="kicker text-ivory/30">Est. 1978 · Rawalpindi</div>
      </div>

      <div className="flex items-center justify-center p-8 md:p-16">
        <form onSubmit={submit} className="w-full max-w-md">
          <div className="eyebrow mb-2">{mode === "in" ? "Welcome" : "Create"}</div>
          <h2 className="display-md text-ink mb-8">{mode === "in" ? "Sign in" : "Open an account"}</h2>

          {mode === "up" && (
            <label className="block mb-5">
              <span className="kicker block mb-2">Full name</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-transparent border-b border-ink/30 py-3 text-ink outline-none focus:border-gold font-serif-jt text-lg" />
            </label>
          )}
          <label className="block mb-5">
            <span className="kicker block mb-2">Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-transparent border-b border-ink/30 py-3 text-ink outline-none focus:border-gold font-serif-jt text-lg" />
          </label>
          <label className="block mb-8">
            <span className="kicker block mb-2">Password</span>
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-transparent border-b border-ink/30 py-3 text-ink outline-none focus:border-gold font-serif-jt text-lg" />
          </label>

          <button disabled={loading} className="w-full bg-ink text-ivory py-4 text-[11px] tracking-[0.26em] uppercase font-semibold btn-press hover:bg-gold hover:text-ink disabled:opacity-50">
            {loading ? "Please wait…" : mode === "in" ? "Sign In" : "Create Account"}
          </button>

          <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-6 text-sm text-stone underline-gold">
            {mode === "in" ? "New here? Create an account" : "Have an account? Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
