import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SitePage } from "@/components/SitePage";
import { AUDIENCES, getAudience } from "@/lib/site-content";

export function generateStaticParams() {
  return AUDIENCES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getAudience(slug);
  return { title: a ? `${a.title} — BIMS` : "BIMS", description: a?.lead };
}

export default async function AudienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const audience = getAudience(slug);
  if (!audience) notFound();

  const { icon: Icon, title, lead, points, cta } = audience;

  return (
    <SitePage eyebrow="Who We Serve" title={title} lead={lead}>
      <Link
        href="/who-we-serve"
        className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" /> Who we serve
      </Link>

      <div className="flex items-center gap-4 mb-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-on-dark">
          <Icon className="h-6 w-6" />
        </span>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {points.map((p) => (
          <div key={p.heading} className="rounded-2xl border border-line bg-paper-dim p-6">
            <h3 className="font-medium text-ink mb-2">{p.heading}</h3>
            <p className="text-sm text-ink-soft leading-relaxed">{p.body}</p>
          </div>
        ))}
      </div>

      <Link
        href={cta.href}
        className="inline-flex items-center gap-2 mt-10 rounded-full bg-navy text-on-dark text-sm font-medium px-6 py-3 hover:bg-navy-soft transition-colors"
      >
        {cta.label} <ArrowRight className="h-4 w-4" />
      </Link>
    </SitePage>
  );
}
