import Link from "next/link";
import { Stethoscope, Scale, Lock, FileCheck2, Users, ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { BrainGraph } from "@/components/BrainGraph";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper">
      <SiteNav />

      {/* Hero — the signature element: two doors into one shared record */}
      <section className="border-b border-line relative overflow-hidden">
        {/* Obsidian-style brain graph backdrop */}
        <div className="absolute inset-0 md:left-[38%]">
          <BrainGraph />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/80 md:via-paper/40 to-transparent pointer-events-none" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-4 min-h-[420px] md:min-h-[500px]">
          <Reveal>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-gold mb-4">
              Brain Injury Management System
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display text-4xl md:text-6xl leading-[1.05] text-ink max-w-3xl">
              One case record.
              <br />
              Two doors in.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-ink-soft text-base md:text-lg">
              BIMS gives patients and their attorneys a single, secure place
              to track evaluations, exchange records, and follow a case from intake
              to report — without a fax machine in sight.
            </p>
          </Reveal>
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pb-16 grid gap-5 sm:grid-cols-2 mt-8">
          {[
            {
              icon: Stethoscope,
              eyebrow: "For patients",
              title: "Patient Portal",
              body: "See where your evaluation stands, review imaging and reports as they're released, and upload signed forms directly to your file.",
              chips: ["Case status", "Imaging & reports", "Upload forms"],
              accent: "sage",
              iconBg: "bg-sage-soft text-sage ring-sage/25",
              cta: "text-sage",
            },
            {
              icon: Scale,
              eyebrow: "For attorneys",
              title: "Attorney Portal",
              body: "Track every client's case stage across your caseload, pull finalized reports the moment they're ready, and share filings back to BIMS staff.",
              chips: ["Whole caseload", "Finalized reports", "Secure filing"],
              accent: "gold",
              iconBg: "bg-gold-soft text-gold ring-gold/25",
              cta: "text-gold",
            },
          ].map(({ icon: Icon, eyebrow, title, body, chips, iconBg, cta }, i) => (
            <Reveal key={title} delay={i * 120}>
            <Link
              href="/login"
              className="card-lift group relative block overflow-hidden rounded-3xl border border-line bg-paper/75 backdrop-blur-md p-6 sm:p-8 shadow-sm hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              {/* hover sheen */}
              <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-accent/10 via-transparent to-transparent" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ring-1 ${iconBg} transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-ink-soft">{eyebrow}</span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl text-ink mt-6">{title}</h2>
                <p className="text-sm text-ink-soft mt-2.5 leading-relaxed">{body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {chips.map((c) => (
                    <li key={c} className="rounded-full border border-line bg-paper-dim px-3 py-1 text-xs text-ink-soft">{c}</li>
                  ))}
                </ul>
                <span className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${cta}`}>
                  Enter portal
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Connected-record graph — interactive brain graph */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <Reveal>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-gold mb-2">One connected record</p>
            <h3 className="font-display text-3xl text-ink mb-2 max-w-2xl">
              Every evaluation, document, and party — linked in one graph
            </h3>
            <p className="text-sm text-ink-soft max-w-xl mb-8">
              Hover any node to trace how a patient&apos;s imaging, reports, and legal
              record connect across BIMS&apos;s services. Move your cursor to nudge the graph.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative h-[440px] md:h-[520px] rounded-2xl bg-paper-dim overflow-hidden">
              <BrainGraph />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-gold mb-2">What it handles</p>
          <h3 className="font-display text-3xl text-ink mb-10">Built around the case file, not a generic inbox</h3>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              icon: FileCheck2,
              title: "Document exchange",
              body: "Imaging, neuropsych reports, consent forms, and billing move between patient, attorney, and BIMS staff with a full audit trail.",
            },
            {
              icon: Users,
              title: "Role-based access",
              body: "Patients see their own file. Attorneys see the matters they represent. Staff manage access from one admin console.",
            },
            {
              icon: Lock,
              title: "Security by default",
              body: "Every session, view, and download is logged. Access follows the same least-privilege model used across BIMS's clinical systems.",
            },
          ].map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} delay={i * 90}>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-on-dark mb-4">
                <Icon className="h-4 w-4" />
              </span>
              <h4 className="font-medium text-ink mb-1.5">{title}</h4>
              <p className="text-sm text-ink-soft leading-relaxed">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Security / compliance note */}
      <section className="border-t border-line bg-navy text-on-dark">
        <div className="mx-auto max-w-6xl px-6 py-14 grid md:grid-cols-[1fr_1.4fr] gap-10">
          <Reveal>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-gold-soft mb-2">Compliance posture</p>
            <h3 className="font-display text-2xl">Designed for a HIPAA-governed environment</h3>
          </Reveal>
          <ul className="space-y-3 text-sm text-on-dark/85">
            <li className="flex gap-3">
              <span className="text-gold-soft font-mono shrink-0">01</span>
              Role-based access control, scoped per matter and per patient record — never a flat permissions list.
            </li>
            <li className="flex gap-3">
              <span className="text-gold-soft font-mono shrink-0">02</span>
              Encryption in transit and at rest, with signed URLs for document access instead of static links.
            </li>
            <li className="flex gap-3">
              <span className="text-gold-soft font-mono shrink-0">03</span>
              Full audit logging of views, downloads, and access grants — reviewable from the admin dashboard.
            </li>
            <li className="flex gap-3">
              <span className="text-gold-soft font-mono shrink-0">04</span>
              MFA and session expiry on every account, with BAA-covered infrastructure for production deployment.
            </li>
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
