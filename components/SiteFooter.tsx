import Link from "next/link";
import { ShieldCheck, Phone, Mail, MapPin } from "lucide-react";
import { NAV, ORG } from "@/lib/site-content";

export function SiteFooter() {
  const columns = NAV.filter((i) => i.children);

  return (
    <footer className="border-t border-line bg-paper-dim">
      <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 w-fit">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-on-dark">
              <ShieldCheck className="h-4 w-4" strokeWidth={2} />
            </span>
            <span className="font-display text-lg tracking-tight text-ink">BIMS</span>
          </Link>
          <p className="mt-4 text-sm text-ink-soft max-w-xs leading-relaxed">
The secure patient &amp; attorney portal from {ORG.name} — the {ORG.fullName}.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-ink-soft">
            <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-gold" /> {ORG.phone}</li>
            <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-gold" /> {ORG.email}</li>
            <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-gold" /> {ORG.location}</li>
          </ul>
        </div>

        {columns.map((col) => (
          <div key={col.label}>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-gold mb-3">{col.label}</p>
            <ul className="space-y-2">
              {col.children!.map((child) => (
                <li key={child.href}>
                  <Link href={child.href} className="text-sm text-ink-soft hover:text-ink transition-colors">
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-ink-soft">
          <p>{ORG.name} — {ORG.product}. Demo environment · no real patient data.</p>
          <p className="font-mono">{ORG.sectors.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
