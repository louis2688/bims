"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import { ReactNode } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

export function PortalShell({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-line bg-paper/95 backdrop-blur sticky top-0 z-30">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-on-dark">
              <ShieldCheck className="h-4 w-4" strokeWidth={2} />
            </span>
            <span className="font-display text-lg tracking-tight text-ink">BIMS</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-ink leading-tight">{user?.name}</p>
              <p className="text-xs text-ink-soft font-mono leading-tight">{user?.id}</p>
            </div>
            <ThemeToggle />
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink-soft hover:border-accent hover:text-accent transition-colors"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
          <h1 className="font-display text-3xl md:text-4xl text-ink mt-1">{title}</h1>
          <div className="redacted-rule mt-5" />
        </div>
        {children}
      </div>
    </div>
  );
}
