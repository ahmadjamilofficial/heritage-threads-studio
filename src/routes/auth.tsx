import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign In | Janjua Tailors" }] }),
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
    if (user) nav({ to: isAdmin ? "/admin" : "/account" });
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
    <main className="grid min-h-[100dvh] bg-parchment lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-ink p-16 text-ivory grain lg:flex">
        <Link to="/" className="text-3xl font-medium">
          Janjua
        </Link>
        <div>
          <div className="eyebrow mb-4 text-gold-soft">House Account</div>
          <h1 className="display-lg italic-display">A wardrobe, kept.</h1>
          <p className="mt-6 max-w-sm leading-relaxed text-ivory/55">
            Track every garment from cutting table to your door. Save measurements. Repeat orders with a single click.
          </p>
        </div>
        <div className="kicker text-ivory/30">Est. 1978 · Rawalpindi</div>
      </div>

      <div className="flex items-center justify-center p-8 md:p-16">
        <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] border border-border/80 bg-card p-8 shadow-[0_20px_50px_-30px_rgba(23,19,17,0.28)]">
          <div className="eyebrow mb-2">{mode === "in" ? "Welcome" : "Create"}</div>
          <h2 className="display-md mb-8 text-ink">{mode === "in" ? "Sign in" : "Open an account"}</h2>

          {mode === "up" && (
            <label className="mb-5 block">
              <span className="kicker mb-2 block">Full name</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full border-b border-ink/30 bg-transparent py-3 text-lg text-ink outline-none focus:border-clay" />
            </label>
          )}
          <label className="mb-5 block">
            <span className="kicker mb-2 block">Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border-b border-ink/30 bg-transparent py-3 text-lg text-ink outline-none focus:border-clay" />
          </label>
          <label className="mb-8 block">
            <span className="kicker mb-2 block">Password</span>
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border-b border-ink/30 bg-transparent py-3 text-lg text-ink outline-none focus:border-clay" />
          </label>

          <button disabled={loading} className="w-full rounded-full bg-ink py-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-ivory btn-press hover:bg-clay hover:text-ink disabled:opacity-50">
            {loading ? "Please wait..." : mode === "in" ? "Sign In" : "Create Account"}
          </button>

          <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-6 text-sm text-stone underline-gold">
            {mode === "in" ? "New here? Create an account" : "Have an account? Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
