import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SitePage } from "@/components/SitePage";
import { SERVICES } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Services — BIMS",
  description: "Brain-injury assessment, imaging, and rehabilitation services from BIMS.",
};

export default function ServicesPage() {
  return (
    <SitePage
      eyebrow="Services"
      title="Assessment, imaging, and rehabilitation — under one roof"
      lead="Every service is built to serve both recovery and the legal record: objective, standardized, and documented to a medico-legal standard."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map(({ slug, icon: Icon, name, tagline }) => (
          <Link
            key={slug}
            href={`/services/${slug}`}
            className="group rounded-2xl border border-line bg-paper-dim p-6 hover:border-accent transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-on-dark">
                <Icon className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-ink-soft group-hover:text-accent transition-colors" />
            </div>
            <h2 className="font-display text-xl text-ink mt-5">{name}</h2>
            <p className="text-sm text-ink-soft mt-1.5">{tagline}</p>
          </Link>
        ))}
      </div>
    </SitePage>
  );
}
