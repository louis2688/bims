"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Role } from "@/lib/mock-data";
import { ShieldCheck, Stethoscope, Scale, Settings } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const ROLE_HOME: Record<Role, string> = {
  patient: "/patient",
  attorney: "/attorney",
  admin: "/admin",
};

const DEMO_ACCOUNTS: { role: Role; label: string; email: string; icon: typeof Stethoscope }[] = [
  { role: "patient", label: "Patient", email: "patient@demo.dev", icon: Stethoscope },
  { role: "attorney", label: "Attorney", email: "attorney@demo.dev", icon: Scale },
  { role: "admin", label: "Staff Admin", email: "admin@demo.dev", icon: Settings },
];

export default function LoginPage() {
  const { user, login, loginAsDemo } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) router.replace(ROLE_HOME[user.role]);
  }, [user, router]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = login(email, password);
    if (!result.ok) setError(result.error ?? "Unable to sign in.");
  };

  const handleDemo = (role: Role) => {
    loginAsDemo(role);
  };

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <header className="px-6 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 w-fit">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-on-dark">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span className="font-display text-lg tracking-tight text-ink">BIMS</span>
        </Link>
        <ThemeToggle />
      </header>

      <main className="flex-1 flex items-center justify-center px-6 pb-16">
        <div className="w-full max-w-md">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-gold mb-2 text-center">Secure sign-in</p>
          <h1 className="font-display text-3xl text-ink text-center mb-8">Welcome back</h1>

          <form onSubmit={handleSubmit} className="bg-paper-dim border border-line rounded-2xl p-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-ink-soft mb-1.5">Email address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-soft mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
              />
            </div>
            {error && <p className="text-sm text-alert">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-lg bg-navy text-on-dark text-sm font-medium py-2.5 hover:bg-navy-soft transition-colors"
            >
              Sign in
            </button>
          </form>

          <div className="mt-8">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-ink-soft mb-3 text-center">
              Or explore a demo role
            </p>
            <div className="grid grid-cols-3 gap-3">
              {DEMO_ACCOUNTS.map(({ role, label, icon: Icon }) => (
                <button
                  key={role}
                  onClick={() => handleDemo(role)}
                  className="flex flex-col items-center gap-2 rounded-xl border border-line bg-paper-dim py-4 hover:border-accent hover:bg-paper-dim transition-colors"
                >
                  <Icon className="h-4 w-4 text-accent" />
                  <span className="text-xs font-medium text-ink">{label}</span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-ink-soft text-center mt-3 font-mono">
              Demo credentials — password: demo1234
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
