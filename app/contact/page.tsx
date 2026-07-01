import type { Metadata } from "next";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { SitePage } from "@/components/SitePage";
import { ORG, SERVICES } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Contact — BIMS",
  description: `Contact the ${ORG.name} intake team.`,
};

export default function ContactPage() {
  return (
    <SitePage
      eyebrow="Contact"
      title="Start a referral or ask a question"
      lead="Patients, attorneys, and providers can reach our intake team directly. This is a demo form — submissions are not sent anywhere."
    >
      <div className="grid lg:grid-cols-[1fr_340px] gap-8">
        {/* Demo contact form */}
        <form className="bg-paper-dim border border-line rounded-2xl p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-ink-soft mb-1.5">Full name</label>
              <input
                type="text"
                className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink-soft mb-1.5">Email</label>
              <input
                type="email"
                className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">I am a…</label>
            <select className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent">
              <option>Patient or family member</option>
              <option>Attorney</option>
              <option>Referring provider</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Service of interest</label>
            <select className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent">
              <option>Not sure yet</option>
              {SERVICES.map((s) => (
                <option key={s.slug}>{s.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-ink-soft mb-1.5">Message</label>
            <textarea
              rows={4}
              className="w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
              placeholder="How can we help?"
            />
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-navy text-on-dark text-sm font-medium px-6 py-3 hover:bg-navy-soft transition-colors"
          >
            Send message <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <aside className="space-y-5">
          <div className="bg-navy text-on-dark rounded-2xl p-6 space-y-4">
            <p className="text-xs font-mono uppercase tracking-wide text-gold-soft">Direct</p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-gold-soft" /> {ORG.phone}</li>
              <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-gold-soft" /> {ORG.email}</li>
              <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-gold-soft" /> {ORG.location}</li>
            </ul>
          </div>
          <div className="bg-paper-dim border border-line rounded-2xl p-6">
            <p className="text-xs font-mono uppercase tracking-wide text-gold mb-2">Existing patient or attorney?</p>
            <p className="text-sm text-ink-soft">Sign in to your portal to view case status and documents.</p>
            <a href="/login" className="inline-block mt-3 text-sm font-medium text-accent hover:underline">
              Go to sign-in →
            </a>
          </div>
        </aside>
      </div>
    </SitePage>
  );
}
