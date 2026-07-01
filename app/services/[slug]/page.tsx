import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, ArrowLeft, Clock, Users } from "lucide-react";
import { SitePage } from "@/components/SitePage";
import { SERVICES, getService } from "@/lib/site-content";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service — BIMS" };
  return { title: `${service.name} — BIMS`, description: service.tagline };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const { icon: Icon, name, tagline, summary, measures, forWho, turnaround } = service;

  return (
    <SitePage eyebrow="Services" title={name} lead={tagline}>
      <Link
        href="/services"
        className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" /> All services
      </Link>

      <div className="grid lg:grid-cols-[1fr_320px] gap-8">
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy text-on-dark">
              <Icon className="h-6 w-6" />
            </span>
            <p className="text-ink-soft text-base leading-relaxed">{summary}</p>
          </div>

          <section className="bg-paper-dim border border-line rounded-2xl p-6">
            <h2 className="font-display text-xl text-ink mb-4">What it captures</h2>
            <ul className="space-y-3">
              {measures.map((m) => (
                <li key={m} className="flex gap-3 text-sm text-ink">
                  <Check className="h-4 w-4 shrink-0 text-sage mt-0.5" />
                  {m}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-5">
          <div className="bg-paper-dim border border-line rounded-2xl p-6">
            <p className="flex items-center gap-2 text-xs font-mono uppercase tracking-wide text-gold mb-2">
              <Users className="h-3.5 w-3.5" /> Typically ordered for
            </p>
            <p className="text-sm text-ink-soft leading-relaxed">{forWho}</p>
          </div>
          <div className="bg-navy text-on-dark rounded-2xl p-6">
            <p className="flex items-center gap-2 text-xs font-mono uppercase tracking-wide text-gold-soft mb-2">
              <Clock className="h-3.5 w-3.5" /> Turnaround
            </p>
            <p className="text-sm text-on-dark/85 leading-relaxed">{turnaround}</p>
          </div>
          <Link
            href="/contact"
            className="block text-center rounded-full bg-navy text-on-dark text-sm font-medium py-3 hover:bg-navy-soft transition-colors"
          >
            Request this service
          </Link>
        </aside>
      </div>
    </SitePage>
  );
}
