"use client";

import { useRef, useState } from "react";
import { CaseDocument } from "@/lib/mock-data";
import { FileText, Upload, Download, Eye } from "lucide-react";

const statusStyle: Record<CaseDocument["status"], string> = {
  Reviewed: "bg-sage-soft text-sage",
  "Pending Review": "bg-gold-soft text-gold",
  "Needs Signature": "bg-alert/15 text-alert",
};

function formatSize(kb: number) {
  if (kb > 1024) return `${(kb / 1024).toFixed(1)} MB`;
  return `${kb} KB`;
}

export function DocumentTable({
  initialDocs,
  allowUpload = true,
}: {
  initialDocs: CaseDocument[];
  allowUpload?: boolean;
}) {
  const [docs, setDocs] = useState(initialDocs);
  const [toast, setToast] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const newDoc: CaseDocument = {
      id: `d-${Date.now()}`,
      name: file.name,
      category: "Legal Correspondence",
      uploadedBy: "You",
      date: new Date().toISOString().slice(0, 10),
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      status: "Pending Review",
    };
    setDocs((prev) => [newDoc, ...prev]);
    showToast(`${file.name} uploaded — routed for staff review.`);
  };

  return (
    <div className="relative">
      {allowUpload && (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFiles(e.dataTransfer.files);
          }}
          className="mb-5 flex items-center justify-between rounded-xl border border-dashed border-line bg-paper-dim px-5 py-4"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy text-on-dark">
              <Upload className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-medium text-ink">Drop a file here, or</p>
              <p className="text-xs text-ink-soft">PDF, JPG, or PNG up to 25 MB — demo only, files stay in this browser tab.</p>
            </div>
          </div>
          <button
            onClick={() => fileInput.current?.click()}
            className="rounded-full bg-navy text-on-dark text-xs font-medium px-4 py-2 hover:bg-navy-soft transition-colors"
          >
            Choose file
          </button>
          <input
            ref={fileInput}
            type="file"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-line">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-paper-dim text-left text-xs font-mono uppercase tracking-wide text-ink-soft">
              <th className="px-4 py-3 font-medium">Document</th>
              <th className="px-4 py-3 font-medium hidden md:table-cell">Category</th>
              <th className="px-4 py-3 font-medium hidden sm:table-cell">Uploaded</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {docs.map((doc, i) => (
              <tr key={doc.id} className={i !== docs.length - 1 ? "border-b border-line" : ""}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-ink-soft shrink-0" />
                    <div>
                      <p className="text-ink font-medium leading-tight">{doc.name}</p>
                      <p className="text-xs text-ink-soft font-mono">{formatSize(doc.sizeKb)}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-ink-soft hidden md:table-cell">{doc.category}</td>
                <td className="px-4 py-3 text-ink-soft hidden sm:table-cell">
                  {doc.date}
                  <div className="text-xs">{doc.uploadedBy}</div>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle[doc.status]}`}>
                    {doc.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-3">
                    <button
                      onClick={() => showToast(`Opening ${doc.name} in secure viewer…`)}
                      className="text-ink-soft hover:text-accent transition-colors"
                      title="View"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => showToast(`Downloading ${doc.name} (audit-logged).`)}
                      className="text-ink-soft hover:text-accent transition-colors"
                      title="Download"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {toast && (
        <div className="fixed bottom-6 right-6 rounded-lg bg-navy text-on-dark text-sm px-4 py-3 shadow-lg max-w-xs">
          {toast}
        </div>
      )}
    </div>
  );
}
