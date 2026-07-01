import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { SitePage } from "@/components/SitePage";
import { ABOUT_PAGES, getAbout } from "@/lib/site-content";

export function generateStaticParams() {
  return ABOUT_PAGES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getAbout(slug);
  return { title: a ? `${a.title} — BIMS` : "BIMS" };
}

export default async function AboutDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const about = getAbout(slug);
  if (!about) notFound();

  const { icon: Icon, title, eyebrow, sections } = about;

  return (
    <SitePage eyebrow={eyebrow} title={title}>
      <Link
        href="/about"
        className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-ink transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" /> About
      </Link>

      <div className="flex items-center gap-4 mb-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-on-dark">
          <Icon className="h-6 w-6" />
        </span>
      </div>

      <div className="space-y-5 max-w-3xl">
        {sections.map((s) => (
          <section key={s.heading} className="rounded-2xl border border-line bg-paper-dim p-6">
            <h2 className="font-display text-xl text-ink mb-2">{s.heading}</h2>
            <p className="text-sm text-ink-soft leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>
    </SitePage>
  );
}
