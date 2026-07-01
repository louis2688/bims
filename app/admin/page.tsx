"use client";

import { RequireRole } from "@/components/RequireRole";
import { PortalShell } from "@/components/PortalShell";
import { PORTAL_USERS, AUDIT_LOG } from "@/lib/mock-data";
import { UserPlus, ShieldAlert } from "lucide-react";

const roleStyle: Record<string, string> = {
  patient: "bg-sage-soft text-sage",
  attorney: "bg-gold-soft text-gold",
  admin: "bg-navy/25 text-accent",
};

export default function AdminPortalPage() {
  return (
    <RequireRole role="admin">
      <PortalShell eyebrow="Staff Admin" title="Portal management">
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8">
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl text-ink">Portal users</h2>
              <button className="flex items-center gap-1.5 rounded-full bg-navy text-on-dark text-xs font-medium px-4 py-2 hover:bg-navy-soft transition-colors">
                <UserPlus className="h-3.5 w-3.5" /> Invite user
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-line">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-paper-dim text-left text-xs font-mono uppercase tracking-wide text-ink-soft">
                    <th className="px-4 py-3 font-medium">Name</th>
                    <th className="px-4 py-3 font-medium">Role</th>
                    <th className="px-4 py-3 font-medium hidden sm:table-cell">Status</th>
                    <th className="px-4 py-3 font-medium hidden sm:table-cell">Last login</th>
                  </tr>
                </thead>
                <tbody>
                  {PORTAL_USERS.map((u, i) => (
                    <tr key={u.id} className={i !== PORTAL_USERS.length - 1 ? "border-b border-line" : ""}>
                      <td className="px-4 py-3">
                        <p className="font-medium text-ink">{u.name}</p>
                        <p className="text-xs text-ink-soft font-mono">{u.id}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium capitalize ${roleStyle[u.role]}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell text-ink-soft">{u.status}</td>
                      <td className="px-4 py-3 hidden sm:table-cell text-ink-soft font-mono text-xs">{u.lastLogin}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl text-ink mb-4">Audit log</h2>
            <div className="space-y-3">
              {AUDIT_LOG.map((entry) => (
                <div key={entry.id} className="flex gap-3 border border-line rounded-xl bg-paper-dim p-4">
                  <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    entry.action.includes("Failed") ? "bg-alert/15 text-alert" : "bg-sage-soft text-sage"
                  }`}>
                    {entry.action.includes("Failed") ? <ShieldAlert className="h-3.5 w-3.5" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-ink">
                      <span className="font-medium">{entry.actor}</span>{" "}
                      <span className="text-ink-soft">{entry.action.toLowerCase()}</span>{" "}
                      <span className="font-medium">{entry.target}</span>
                    </p>
                    <p className="text-xs text-ink-soft font-mono mt-0.5">{entry.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </PortalShell>
    </RequireRole>
  );
}
