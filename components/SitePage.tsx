import { ReactNode } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Reveal } from "@/components/Reveal";

// Shared shell for public marketing/content pages: nav + titled header + footer.
export function SitePage({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-paper flex flex-col">
      <SiteNav />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-6 pt-14 pb-6">
          <Reveal>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-gold mb-3">{eyebrow}</p>
            <h1 className="font-display text-4xl md:text-5xl leading-[1.05] text-ink max-w-3xl">{title}</h1>
            {lead && <p className="mt-5 max-w-2xl text-ink-soft text-base md:text-lg">{lead}</p>}
          </Reveal>
          <div className="redacted-rule mt-8" />
        </div>
        <Reveal delay={140} className="mx-auto max-w-6xl px-6 pb-20">{children}</Reveal>
      </main>
      <SiteFooter />
    </div>
  );
}
