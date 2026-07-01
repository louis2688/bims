export type Role = "patient" | "attorney" | "admin";

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  password: string; // demo only
}

export const DEMO_USERS: DemoUser[] = [
  { id: "p-1001", name: "Maria Santos", email: "patient@demo.dev", role: "patient", password: "demo1234" },
  { id: "a-2001", name: "James Alden, Esq.", email: "attorney@demo.dev", role: "attorney", password: "demo1234" },
  { id: "adm-1", name: "Priya Nandan", email: "admin@demo.dev", role: "admin", password: "demo1234" },
];

export interface CaseDocument {
  id: string;
  name: string;
  category: "Imaging" | "Neuropsych Report" | "Billing" | "Legal Correspondence" | "Consent Form";
  uploadedBy: string;
  date: string;
  sizeKb: number;
  status: "Reviewed" | "Pending Review" | "Needs Signature";
}

export const PATIENT_DOCUMENTS: CaseDocument[] = [
  { id: "d1", name: "MRI_Brain_2026-05-14.pdf", category: "Imaging", uploadedBy: "BIMS Radiology", date: "2026-05-14", sizeKb: 8420, status: "Reviewed" },
  { id: "d2", name: "Neuropsych_Eval_Summary.pdf", category: "Neuropsych Report", uploadedBy: "Dr. H. Odom", date: "2026-05-22", sizeKb: 1180, status: "Reviewed" },
  { id: "d3", name: "Consent_Release_of_Records.pdf", category: "Consent Form", uploadedBy: "Maria Santos", date: "2026-06-02", sizeKb: 220, status: "Needs Signature" },
  { id: "d4", name: "Billing_Statement_June.pdf", category: "Billing", uploadedBy: "BIMS Billing", date: "2026-06-18", sizeKb: 340, status: "Pending Review" },
];

export interface CaseFile {
  id: string;
  patientName: string;
  patientId: string;
  matter: string;
  attorneyName: string;
  stage: number; // 0-4 index into CASE_STAGES
  lastActivity: string;
  documentsCount: number;
}

export const CASE_STAGES = [
  "Intake & Records Request",
  "Clinical Evaluation",
  "Neuropsych & Imaging Review",
  "Report Finalized",
  "Sent to Attorney",
];

export const ATTORNEY_CASELOAD: CaseFile[] = [
  { id: "c-3391", patientName: "Maria Santos", patientId: "p-1001", matter: "Santos v. Fairview Transit Authority", attorneyName: "James Alden, Esq.", stage: 3, lastActivity: "2026-06-24", documentsCount: 4 },
  { id: "c-3402", patientName: "David Kim", patientId: "p-1002", matter: "Kim v. Redgate Construction", attorneyName: "James Alden, Esq.", stage: 1, lastActivity: "2026-06-20", documentsCount: 2 },
  { id: "c-3417", patientName: "Aaliyah Brooks", patientId: "p-1003", matter: "Brooks v. Metro Rail Co.", attorneyName: "James Alden, Esq.", stage: 4, lastActivity: "2026-06-28", documentsCount: 7 },
  { id: "c-3429", patientName: "Tomas Ruiz", patientId: "p-1004", matter: "Ruiz v. Independent Adjuster Group", attorneyName: "James Alden, Esq.", stage: 0, lastActivity: "2026-06-29", documentsCount: 1 },
];

export interface AuditEntry {
  id: string;
  actor: string;
  role: Role;
  action: string;
  target: string;
  timestamp: string;
}

export const AUDIT_LOG: AuditEntry[] = [
  { id: "e1", actor: "Maria Santos", role: "patient", action: "Viewed document", target: "MRI_Brain_2026-05-14.pdf", timestamp: "2026-06-30 09:12" },
  { id: "e2", actor: "James Alden, Esq.", role: "attorney", action: "Downloaded document", target: "Neuropsych_Eval_Summary.pdf", timestamp: "2026-06-29 16:41" },
  { id: "e3", actor: "Priya Nandan", role: "admin", action: "Granted portal access", target: "David Kim (p-1002)", timestamp: "2026-06-28 11:05" },
  { id: "e4", actor: "System", role: "admin", action: "Failed login attempt (3x)", target: "unknown@attempt.io", timestamp: "2026-06-27 02:14" },
  { id: "e5", actor: "James Alden, Esq.", role: "attorney", action: "Uploaded document", target: "Demand_Letter_Draft.pdf", timestamp: "2026-06-26 14:52" },
];

export const PORTAL_USERS = [
  { id: "p-1001", name: "Maria Santos", role: "patient" as Role, status: "Active", lastLogin: "2026-06-30" },
  { id: "p-1002", name: "David Kim", role: "patient" as Role, status: "Active", lastLogin: "2026-06-25" },
  { id: "p-1003", name: "Aaliyah Brooks", role: "patient" as Role, status: "Invited", lastLogin: "—" },
  { id: "a-2001", name: "James Alden, Esq.", role: "attorney" as Role, status: "Active", lastLogin: "2026-06-29" },
  { id: "a-2002", name: "Renee Okafor, Esq.", role: "attorney" as Role, status: "Active", lastLogin: "2026-06-18" },
  { id: "adm-1", name: "Priya Nandan", role: "admin" as Role, status: "Active", lastLogin: "2026-06-30" },
];
