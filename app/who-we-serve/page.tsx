import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SitePage } from "@/components/SitePage";
import { AUDIENCES } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Who We Serve — BIMS",
  description: "How BIMS serves patients, attorneys, and referring providers.",
};

export default function WhoWeServePage() {
  return (
    <SitePage
      eyebrow="Who We Serve"
      title="One record. Different doors in."
      lead="Patients, attorneys, and referring providers each need something different from the same case file. BIMS gives each a purpose-built view."
    >
      <div className="grid sm:grid-cols-3 gap-5">
        {AUDIENCES.map(({ slug, icon: Icon, title, lead }) => (
          <Link
            key={slug}
            href={`/who-we-serve/${slug}`}
            className="group rounded-2xl border border-line bg-paper-dim p-6 hover:border-accent transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-on-dark">
                <Icon className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-ink-soft group-hover:text-accent transition-colors" />
            </div>
            <h2 className="font-display text-xl text-ink mt-5">{title}</h2>
            <p className="text-sm text-ink-soft mt-1.5 line-clamp-3">{lead}</p>
          </Link>
        ))}
      </div>
    </SitePage>
  );
}
