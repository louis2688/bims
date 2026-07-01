"use client";

import { RequireRole } from "@/components/RequireRole";
import { PortalShell } from "@/components/PortalShell";
import { CaseStepper } from "@/components/CaseStepper";
import { DocumentTable } from "@/components/DocumentTable";
import { PATIENT_DOCUMENTS } from "@/lib/mock-data";
import { CalendarDays, MessageSquareText, Phone } from "lucide-react";

export default function PatientPortalPage() {
  return (
    <RequireRole role="patient">
      <PortalShell eyebrow="Patient Portal" title="Santos v. Fairview Transit Authority">
        <div className="grid lg:grid-cols-[1fr_320px] gap-8">
          <div className="space-y-8">
            <section className="bg-paper-dim border border-line rounded-2xl p-6">
              <h2 className="font-display text-xl text-ink mb-6">Case status</h2>
              <CaseStepper currentStage={3} />
            </section>

            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-xl text-ink">Your documents</h2>
                <span className="text-xs font-mono text-ink-soft">{PATIENT_DOCUMENTS.length} files</span>
              </div>
              <DocumentTable initialDocs={PATIENT_DOCUMENTS} />
            </section>
          </div>

          <aside className="space-y-5">
            <div className="bg-navy text-on-dark rounded-2xl p-6">
              <p className="text-xs font-mono uppercase tracking-wide text-gold-soft mb-2">Next appointment</p>
              <div className="flex items-center gap-2 mb-1">
                <CalendarDays className="h-4 w-4" />
                <p className="font-medium">Jul 9, 2026 · 10:30 AM</p>
              </div>
              <p className="text-sm text-on-dark/75">Follow-up neuropsych review, BIMS Clinic — Room 4B</p>
            </div>

            <div className="bg-paper-dim border border-line rounded-2xl p-6">
              <p className="text-xs font-mono uppercase tracking-wide text-ink-soft mb-3">Your care team</p>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-ink">Dr. Helen Odom</p>
                  <p className="text-ink-soft text-xs">Neuropsychologist</p>
                </div>
                <div>
                  <p className="font-medium text-ink">James Alden, Esq.</p>
                  <p className="text-ink-soft text-xs">Attorney of record</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-line py-2 text-xs font-medium text-ink hover:border-accent transition-colors">
                  <MessageSquareText className="h-3.5 w-3.5" /> Message
                </button>
                <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-line py-2 text-xs font-medium text-ink hover:border-accent transition-colors">
                  <Phone className="h-3.5 w-3.5" /> Call clinic
                </button>
              </div>
            </div>
          </aside>
        </div>
      </PortalShell>
    </RequireRole>
  );
}
