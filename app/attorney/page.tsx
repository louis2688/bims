"use client";

import { useState } from "react";
import { RequireRole } from "@/components/RequireRole";
import { PortalShell } from "@/components/PortalShell";
import { DocumentTable } from "@/components/DocumentTable";
import { ATTORNEY_CASELOAD, CASE_STAGES, PATIENT_DOCUMENTS } from "@/lib/mock-data";
import { ChevronDown, FolderOpen } from "lucide-react";

export default function AttorneyPortalPage() {
  const [openCase, setOpenCase] = useState<string | null>(ATTORNEY_CASELOAD[0].id);

  return (
    <RequireRole role="attorney">
      <PortalShell eyebrow="Attorney Portal" title="Your caseload">
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-paper-dim border border-line rounded-2xl p-5">
            <p className="text-xs font-mono uppercase tracking-wide text-ink-soft">Active matters</p>
            <p className="font-display text-3xl text-ink mt-1">{ATTORNEY_CASELOAD.length}</p>
          </div>
          <div className="bg-paper-dim border border-line rounded-2xl p-5">
            <p className="text-xs font-mono uppercase tracking-wide text-ink-soft">Reports ready</p>
            <p className="font-display text-3xl text-ink mt-1">
              {ATTORNEY_CASELOAD.filter((c) => c.stage >= 3).length}
            </p>
          </div>
          <div className="bg-paper-dim border border-line rounded-2xl p-5">
            <p className="text-xs font-mono uppercase tracking-wide text-ink-soft">Awaiting intake</p>
            <p className="font-display text-3xl text-ink mt-1">
              {ATTORNEY_CASELOAD.filter((c) => c.stage === 0).length}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {ATTORNEY_CASELOAD.map((c) => {
            const open = openCase === c.id;
            return (
              <div key={c.id} className="border border-line rounded-2xl bg-paper-dim overflow-hidden">
                <button
                  onClick={() => setOpenCase(open ? null : c.id)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-paper-dim transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-soft text-gold shrink-0">
                      <FolderOpen className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-medium text-ink text-sm">{c.matter}</p>
                      <p className="text-xs text-ink-soft font-mono mt-0.5">
                        {c.id} · {c.patientName} · updated {c.lastActivity}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="hidden sm:inline-block text-xs font-medium text-accent bg-sage-soft px-2.5 py-1 rounded-full">
                      {CASE_STAGES[c.stage]}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-ink-soft transition-transform ${open ? "rotate-180" : ""}`} />
                  </div>
                </button>
                {open && (
                  <div className="px-5 pb-5 pt-1 border-t border-line">
                    <p className="text-xs text-ink-soft mb-3 mt-3">
                      Documents shared for <span className="font-medium text-ink">{c.patientName}</span>
                    </p>
                    <DocumentTable initialDocs={c.stage >= 2 ? PATIENT_DOCUMENTS : PATIENT_DOCUMENTS.slice(0, 1)} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </PortalShell>
    </RequireRole>
  );
}
