import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SitePage } from "@/components/SitePage";
import { ABOUT_PAGES, ORG } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About — BIMS",
  description: ORG.mission,
};

export default function AboutPage() {
  return (
    <SitePage
      eyebrow="About"
      title="Mission & Overview"
      lead={ORG.mission}
    >
      <div className="grid lg:grid-cols-[1fr_320px] gap-8">
        <div className="space-y-6 text-ink-soft text-base leading-relaxed">
          <p>
            {ORG.name} — the {ORG.fullName} — is a specialized brain-injury
            organization based in {ORG.location}. We bring advanced imaging, neuropsychological
            testing, independent medical examinations, life care planning, and
            rehabilitation into a single coordinated practice.
          </p>
          <p>
            Brain injury sits at the intersection of medicine and the law. A
            patient needs treatment and a path to recovery; their attorney needs
            objective, defensible evidence. We are built to serve both — and
            BIMS is the secure portal that connects them to the same case file.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            {ABOUT_PAGES.map((a) => (
              <Link
                key={a.slug}
                href={`/about/${a.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-line bg-paper-dim px-5 py-4 hover:border-accent transition-colors"
              >
                <span className="text-sm font-medium text-ink">{a.title}</span>
                <ArrowUpRight className="h-4 w-4 text-ink-soft group-hover:text-accent transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        <aside className="space-y-5">
          <div className="bg-paper-dim border border-line rounded-2xl p-6">
            <p className="text-xs font-mono uppercase tracking-wide text-gold mb-3">We work across</p>
            <ul className="space-y-2">
              {ORG.sectors.map((s) => (
                <li key={s} className="text-sm text-ink flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-navy text-on-dark rounded-2xl p-6">
            <p className="text-xs font-mono uppercase tracking-wide text-gold-soft mb-2">Talk to us</p>
            <p className="text-sm text-on-dark/85">{ORG.phone}</p>
            <p className="text-sm text-on-dark/85">{ORG.email}</p>
            <Link href="/contact" className="inline-block mt-3 text-sm font-medium text-gold-soft hover:underline">
              Contact intake →
            </Link>
          </div>
        </aside>
      </div>
    </SitePage>
  );
}
