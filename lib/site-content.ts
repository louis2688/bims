// Marketing/site content for BIMS — the public-facing National Brain Injury
// Institute presence that fronts the patient & attorney portals.
// Content is modeled on BIMS's real service lines (comprehensive neuro
// evaluation, DTI, neuropsych, life care plans, IMEs, brain rehabilitation).
// Demo content — not medical advice, no real patient data.

import {
  Stethoscope,
  Brain,
  ClipboardList,
  FileText,
  Scale,
  Activity,
  Users,
  UserRound,
  Building2,
  FlaskConical,
  Compass,
  Target,
  type LucideIcon,
} from "lucide-react";

export interface NavChild {
  label: string;
  href: string;
  blurb?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

// ---- Primary navigation tree (menu + sub-menus) ----------------------------

export const NAV: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Comprehensive Neuro Evaluation", href: "/services/comprehensive-neuro-evaluation", blurb: "Full clinical work-up of brain injury" },
      { label: "Diffusion Tensor Imaging (DTI)", href: "/services/diffusion-tensor-imaging", blurb: "Advanced MRI of white-matter tracts" },
      { label: "Neuropsychological Testing", href: "/services/neuropsychological-testing", blurb: "Standardized cognitive assessment" },
      { label: "Life Care Plans", href: "/services/life-care-plans", blurb: "Lifetime cost-of-care projection" },
      { label: "Independent Medical Examinations", href: "/services/independent-medical-examinations", blurb: "Objective third-party medical review" },
      { label: "Brain Rehabilitation", href: "/services/brain-rehabilitation", blurb: "Structured recovery & therapy programs" },
    ],
  },
  {
    label: "Who We Serve",
    href: "/who-we-serve",
    children: [
      { label: "Patients", href: "/who-we-serve/patients", blurb: "Injured individuals & families" },
      { label: "Attorneys", href: "/who-we-serve/attorneys", blurb: "Personal-injury & disability counsel" },
      { label: "Referring Providers", href: "/who-we-serve/referring-providers", blurb: "Physicians & case managers" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Mission & Overview", href: "/about", blurb: "Who we are and what we do" },
      { label: "Clinical Approach", href: "/about/clinical-approach", blurb: "How our multidisciplinary model works" },
      { label: "Research & Clinical Trials", href: "/about/research", blurb: "Neuroscience & trials participation" },
    ],
  },
  {
    label: "Portals",
    href: "/login",
    children: [
      { label: "Patient Portal", href: "/patient", blurb: "Track your case & documents" },
      { label: "Attorney Portal", href: "/attorney", blurb: "Manage your caseload" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

// ---- Service detail pages --------------------------------------------------

export interface ServicePage {
  slug: string;
  icon: LucideIcon;
  name: string;
  tagline: string;
  summary: string;
  measures: string[];   // "What it captures"
  forWho: string;       // who it's typically ordered for
  turnaround: string;
}

export const SERVICES: ServicePage[] = [
  {
    slug: "comprehensive-neuro-evaluation",
    icon: Stethoscope,
    name: "Comprehensive Neuro Evaluation",
    tagline: "A single, coordinated work-up of a brain injury",
    summary:
      "Our comprehensive neurological evaluation brings imaging, cognitive testing, and clinical examination together into one coordinated assessment. Instead of a scatter of unrelated reports, the patient and their attorney receive a unified picture of injury, function, and prognosis — documented to a medico-legal standard.",
    measures: [
      "Detailed clinical history and mechanism of injury",
      "Physical and neurological examination findings",
      "Correlated imaging and neuropsychological results",
      "Diagnostic impression and functional prognosis",
    ],
    forWho: "New patients establishing baseline injury severity, and cases where prior work-ups were incomplete or contradictory.",
    turnaround: "Typically 2–3 weeks from records receipt to final report.",
  },
  {
    slug: "diffusion-tensor-imaging",
    icon: Brain,
    name: "Diffusion Tensor Imaging (DTI)",
    tagline: "Advanced MRI that shows injury conventional scans miss",
    summary:
      "Diffusion Tensor Imaging is an advanced MRI technique that maps the brain's white-matter tracts and quantifies their integrity. It can reveal diffuse axonal injury that standard CT and MRI report as 'normal' — often the objective evidence that separates a documented traumatic brain injury from a disputed one.",
    measures: [
      "Fractional anisotropy across major white-matter tracts",
      "Regions of reduced connectivity vs. normative data",
      "Tractography visualizations for the case file",
      "Radiologist interpretation tied to reported symptoms",
    ],
    forWho: "Mild-to-moderate TBI where symptoms persist but routine imaging appears unremarkable.",
    turnaround: "Imaging scheduled within days; interpreted report in 1–2 weeks.",
  },
  {
    slug: "neuropsychological-testing",
    icon: ClipboardList,
    name: "Neuropsychological Testing",
    tagline: "Standardized measurement of cognition and function",
    summary:
      "Neuropsychological testing uses validated, standardized instruments to measure memory, attention, processing speed, executive function, and mood. Administered by clinicians and scored against normative populations, it converts a patient's 'I can't concentrate anymore' into defensible, quantified deficits.",
    measures: [
      "Memory, attention, and processing-speed indices",
      "Executive function and problem-solving performance",
      "Validity and effort measures to pre-empt challenge",
      "Mood and behavioral screening",
    ],
    forWho: "Documenting cognitive impairment for treatment planning, disability claims, and litigation.",
    turnaround: "Testing session plus scored report in 2–3 weeks.",
  },
  {
    slug: "life-care-plans",
    icon: FileText,
    name: "Life Care Plans",
    tagline: "A defensible projection of lifetime care needs and cost",
    summary:
      "A life care plan is a comprehensive, itemized projection of the medical care, therapy, equipment, and support a brain-injured individual will need over their lifetime — with associated costs. It is a cornerstone document for settlement valuation and long-term family planning.",
    measures: [
      "Projected medical, therapeutic, and nursing needs",
      "Equipment, medication, and home-modification costs",
      "Age- and severity-adjusted cost tables",
      "Assumptions and sources documented for cross-examination",
    ],
    forWho: "Catastrophic and moderate-severe injuries heading toward settlement or trial.",
    turnaround: "4–6 weeks depending on records volume and consultations.",
  },
  {
    slug: "independent-medical-examinations",
    icon: Scale,
    name: "Independent Medical Examinations",
    tagline: "Objective third-party review of injury and causation",
    summary:
      "An Independent Medical Examination (IME) provides an objective, third-party medical opinion on diagnosis, causation, and prognosis. Our examiners produce clear, well-supported reports that withstand scrutiny from opposing counsel and claims reviewers alike.",
    measures: [
      "Independent examination and records review",
      "Opinion on causation and pre-existing conditions",
      "Assessment of maximum medical improvement",
      "Work-capacity and restriction findings",
    ],
    forWho: "Insurers, defense and plaintiff counsel, and disability carriers needing a neutral opinion.",
    turnaround: "Report within 1–2 weeks of examination.",
  },
  {
    slug: "brain-rehabilitation",
    icon: Activity,
    name: "Brain Rehabilitation",
    tagline: "Structured programs that rebuild function after injury",
    summary:
      "Our brain rehabilitation programs pair cognitive, physical, and behavioral therapy into a structured recovery pathway. Treatment is coordinated across disciplines and tracked against measurable goals, so progress is visible to the patient, the care team, and — where relevant — the legal record.",
    measures: [
      "Individualized, goal-based treatment plans",
      "Cognitive, occupational, and physical therapy",
      "Support for co-occurring mental-health conditions",
      "Documented progress against functional milestones",
    ],
    forWho: "Patients moving from diagnosis into active recovery and return-to-life planning.",
    turnaround: "Ongoing programs; plans reviewed on a rolling basis.",
  },
];

export function getService(slug: string): ServicePage | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

// ---- "Who we serve" audience pages -----------------------------------------

export interface AudiencePage {
  slug: string;
  icon: LucideIcon;
  title: string;
  lead: string;
  points: { heading: string; body: string }[];
  cta: { label: string; href: string };
}

export const AUDIENCES: AudiencePage[] = [
  {
    slug: "patients",
    icon: UserRound,
    title: "For Patients & Families",
    lead: "A brain injury upends everyday life. BIMS gives you one secure place to understand your evaluation, follow your case, and stay connected to your care team.",
    points: [
      { heading: "See where you stand", body: "Follow your case from intake through report in a clear, staged tracker — no guessing where things are." },
      { heading: "Your records, in one place", body: "Imaging, reports, and consent forms live in a single file you can view and download securely." },
      { heading: "Stay connected", body: "Message your care team and keep your attorney's office in the loop without playing phone tag." },
    ],
    cta: { label: "Open the Patient Portal", href: "/patient" },
  },
  {
    slug: "attorneys",
    icon: Scale,
    title: "For Attorneys",
    lead: "Objective, well-documented brain-injury evidence — delivered on a timeline you can plan around, through a portal built for caseloads.",
    points: [
      { heading: "Litigation-ready documentation", body: "DTI, neuropsych, IME, and life-care-plan reports written to withstand cross-examination." },
      { heading: "Track every matter", body: "See each client's case stage across your whole caseload and pull finalized reports the moment they're ready." },
      { heading: "Secure exchange", body: "Share filings and records back to BIMS staff with a full audit trail — no fax, no unsecured email." },
    ],
    cta: { label: "Open the Attorney Portal", href: "/attorney" },
  },
  {
    slug: "referring-providers",
    icon: Building2,
    title: "For Referring Providers",
    lead: "Physicians, case managers, and clinics rely on BIMS for the specialized brain-injury work-ups they can't run in-house.",
    points: [
      { heading: "Specialized capability", body: "Advanced imaging and neuropsychological assessment beyond a general practice's toolkit." },
      { heading: "Coordinated care", body: "We report back to you, so your patient's record stays whole and your treatment plan stays informed." },
      { heading: "Simple referrals", body: "Send a referral and records securely; we handle scheduling and keep you updated on status." },
    ],
    cta: { label: "Contact our intake team", href: "/contact" },
  },
];

export function getAudience(slug: string): AudiencePage | undefined {
  return AUDIENCES.find((a) => a.slug === slug);
}

// ---- About sub-pages -------------------------------------------------------

export interface AboutPage {
  slug: string;
  icon: LucideIcon;
  title: string;
  eyebrow: string;
  sections: { heading: string; body: string }[];
}

export const ABOUT_PAGES: AboutPage[] = [
  {
    slug: "clinical-approach",
    icon: Compass,
    title: "Our Clinical Approach",
    eyebrow: "About",
    sections: [
      { heading: "One coordinated team", body: "Neurologists, neuropsychologists, radiologists, and rehabilitation specialists work from a shared case file — not in silos. Findings are correlated, not just collected." },
      { heading: "Objective and defensible", body: "Every service is built to a medico-legal standard: standardized instruments, validity measures, documented assumptions, and reports that hold up under scrutiny." },
      { heading: "The whole patient", body: "We treat co-occurring disorders and severe mental-health conditions alongside the injury itself, because recovery rarely happens in isolation." },
    ],
  },
  {
    slug: "research",
    icon: FlaskConical,
    title: "Research & Clinical Trials",
    eyebrow: "About",
    sections: [
      { heading: "Rooted in neuroscience", body: "BIMS operates across clinical trials, neuroscience, health diagnostics, and rehabilitation — keeping our assessment methods aligned with current evidence." },
      { heading: "Advancing TBI diagnostics", body: "Techniques like Diffusion Tensor Imaging move the field from 'the scan looks normal' toward objective, quantifiable measures of brain injury." },
      { heading: "Trials participation", body: "Where appropriate, patients may be connected to relevant clinical trials — expanding options beyond standard care." },
    ],
  },
];

export function getAbout(slug: string): AboutPage | undefined {
  return ABOUT_PAGES.find((a) => a.slug === slug);
}

// ---- Org constants ---------------------------------------------------------

export const ORG = {
  name: "BIMS",
  short: "BIMS",
  product: "BIMS",
  fullName: "Brain Injury Management System",
  phone: "+1 866 983 3167",
  email: "info@bims.health",
  location: "Dallas, Texas",
  sectors: ["Clinical Trials", "Healthcare", "Health Diagnostics", "Neuroscience", "Rehabilitation"],
  mission:
    "BIMS specializes in the assessment, diagnosis, and rehabilitation of traumatic brain injury — combining advanced imaging, neuropsychological testing, and coordinated care into evidence that serves both recovery and the legal record.",
};

export const ABOUT_TARGET: LucideIcon = Target;
export const ABOUT_USERS: LucideIcon = Users;
