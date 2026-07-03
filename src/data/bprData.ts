import { ProcessStep, Bottleneck, ComparisonRow, KPI, DocSection } from "../types";

/**
 * Traditional manual banking account-opening process steps (As-Is).
 * Total cycle time: ~10,080 minutes (~7 days)
 * Total cost: ~$45.00
 */
export const traditionalSteps: ProcessStep[] = [
  {
    id: 1,
    title: "Commute & Queue at Branch",
    department: "Customer / Front Branch",
    timeSpent: "45 mins",
    timeInMinutes: 45,
    costEstimate: 2.00,
    isManual: true,
    description: "The customer travels to a physical branch location, waits in the customer lobby queue, and requests a paper account application dossier from a representative.",
    paperworkRequired: true,
    duplicateDataEntry: false,
    iconName: "MapPin"
  },
  {
    id: 2,
    title: "Handwritten Form Entry",
    department: "Customer",
    timeSpent: "60 mins",
    timeInMinutes: 60,
    costEstimate: 1.00,
    isManual: true,
    description: "Customer manually writes down personal, employment, and credit details on multi-page paper forms and brings physical photocopies of their ID and address proofs.",
    paperworkRequired: true,
    duplicateDataEntry: false,
    iconName: "FileText"
  },
  {
    id: 3,
    title: "Teller Verification & Data Entry",
    department: "Branch Teller",
    timeSpent: "30 mins",
    timeInMinutes: 30,
    costEstimate: 5.00,
    isManual: true,
    description: "A branch representative physically reviews the paper documents, stamps photocopies as 'Original Seen', and manually re-types all handwritten fields into a legacy terminal database.",
    paperworkRequired: true,
    duplicateDataEntry: true,
    iconName: "Keyboard"
  },
  {
    id: 4,
    title: "Dossier Scanning & HQ Queueing",
    department: "Branch Operations",
    timeSpent: "24 hours",
    timeInMinutes: 1440,
    costEstimate: 4.00,
    isManual: true,
    description: "The application dossier is compiled into a physical binder. Dossiers are scanned in end-of-day batches and queued in a database for dispatch to central processing HQ.",
    paperworkRequired: true,
    duplicateDataEntry: false,
    iconName: "Inbox"
  },
  {
    id: 5,
    title: "Central Identity & KYC Audit",
    department: "HQ KYC Division",
    timeSpent: "48 hours",
    timeInMinutes: 2880,
    costEstimate: 10.00,
    isManual: true,
    description: "A centralized KYC investigator pulls the scanned file from a queue, manually opens registry databases to check passport validity and verifies address proofs physically. High backlogs.",
    paperworkRequired: true,
    duplicateDataEntry: true,
    iconName: "UserCheck"
  },
  {
    id: 6,
    title: "Credit Risk Scoring Review",
    department: "Underwriting Dept",
    timeSpent: "24 hours",
    timeInMinutes: 1440,
    costEstimate: 8.00,
    isManual: true,
    description: "Underwriters manually query credit reference bureaus, calculate debt-to-income spreadsheets, and manually cross-reference internal records to assign a risk rating.",
    paperworkRequired: false,
    duplicateDataEntry: true,
    iconName: "ShieldAlert"
  },
  {
    id: 7,
    title: "AML & Sanctions Checking",
    department: "Compliance Team",
    timeSpent: "12 hours",
    timeInMinutes: 720,
    costEstimate: 6.00,
    isManual: true,
    description: "A compliance officer manually runs the applicant's name and details through watchlist databases to prevent money laundering, checking potential false-positives.",
    paperworkRequired: false,
    duplicateDataEntry: true,
    iconName: "SearchCode"
  },
  {
    id: 8,
    title: "Multi-Level Management Sign-Off",
    department: "Branch / HQ Managers",
    timeSpent: "24 hours",
    timeInMinutes: 1440,
    costEstimate: 5.00,
    isManual: true,
    description: "The complete digital-and-paper file is routed to managers for formal sign-off. High queue times as files sit on executive desks waiting for wet signatures.",
    paperworkRequired: true,
    duplicateDataEntry: false,
    iconName: "CheckSquare"
  },
  {
    id: 9,
    title: "Ledger Setup & Kit Activation",
    department: "Core Banking Team",
    timeSpent: "12 hours",
    timeInMinutes: 720,
    costEstimate: 3.00,
    isManual: true,
    description: "A data-entry clerk updates the core system ledger to assign a new account number, printing a debit card and checklist dispatch slip.",
    paperworkRequired: true,
    duplicateDataEntry: true,
    iconName: "Server"
  },
  {
    id: 10,
    title: "Welcome Kit Postal Delivery",
    department: "Logistic Dispatch",
    timeSpent: "72 hours",
    timeInMinutes: 4320,
    costEstimate: 1.00,
    isManual: true,
    description: "The physical debit card, PIN mailer, and paper welcome booklets travel via external courier post to the customer's billing address. Account becomes active upon delivery.",
    paperworkRequired: true,
    duplicateDataEntry: false,
    iconName: "Truck"
  }
];

/**
 * Redesigned digitially transformed banking account-opening process steps (To-Be).
 * Total cycle time: ~4 minutes
 * Total cost: ~$2.50
 */
export const redesignedSteps: ProcessStep[] = [
  {
    id: 1,
    title: "Digital Capture & e-KYC Selfie",
    department: "Customer Self-Service",
    timeSpent: "2 mins",
    timeInMinutes: 2,
    costEstimate: 0.10,
    isManual: false,
    description: "The customer opens the mobile bank app, inputs their phone, captures high-resolution photographs of their national ID card, and performs a live biometric facial selfie.",
    paperworkRequired: false,
    duplicateDataEntry: false,
    iconName: "Smartphone"
  },
  {
    id: 2,
    title: "AI OCR & Automated API Auditing",
    department: "Automated Orchestrator API",
    timeSpent: "1.5 mins",
    timeInMinutes: 1.5,
    costEstimate: 1.20,
    isManual: false,
    description: "Intelligent OCR instantly extracts data fields. The system automatically queries governmental identity databases, cross-references credit agencies, and executes real-time AML/Sanction watchlists matching via web hooks.",
    paperworkRequired: false,
    duplicateDataEntry: false,
    iconName: "Cpu"
  },
  {
    id: 3,
    title: "Instant Verification & Core Setup",
    department: "Core Banking Ledger Engine",
    timeSpent: "0.5 mins",
    timeInMinutes: 0.5,
    costEstimate: 1.20,
    isManual: false,
    description: "Standard risk applications are immediately auto-approved. The core system ledger creates the account, activates online banking, and provisions an instantly usable virtual debit card to Apple/Google Wallet.",
    paperworkRequired: false,
    duplicateDataEntry: false,
    iconName: "Zap"
  }
];

/**
 * Detailed bottleneck inventory for legacy banking system.
 */
export const bottlenecks: Bottleneck[] = [
  {
    id: "B1",
    stepName: "Branch Queue & Handwritten Dossiers",
    symptom: "Customer delays up to 2 hours just to acquire and fill complex banking documentation.",
    rootCause: "Over-reliance on physical branches for administrative entry. Compliance policies historically written around physical wet-ink signatures.",
    bprImpact: "Digital Self-Service channels completely remove branch commuting and queues. E-Signatures and biometric scans replace wet-ink mandates.",
    severity: "Medium"
  },
  {
    id: "B2",
    stepName: "Manual Legacy Data Re-typing",
    symptom: "12% of applications are delayed or rejected due to typing errors, illegible handwriting, or misspelled names.",
    rootCause: "Tellers manually re-keying data from scanned forms into legacy core screens, creating a second layer of administrative waste and risk.",
    bprImpact: "Direct API injection from OCR-extracted verified digital credentials eliminates human input errors entirely.",
    severity: "High"
  },
  {
    id: "B3",
    stepName: "Centralized Manual HQ KYC Backlog",
    symptom: "Applications sit in 'In Review' status for 48-72 hours. Staff size increases linearly with transaction volume.",
    rootCause: "Every application requires manual dual-custody eyeball inspection of ID cards against printed copies.",
    bprImpact: "Automated Identity and live face-matching APIs process 95% of standard cases in under 10 seconds.",
    severity: "High"
  },
  {
    id: "B4",
    stepName: "Hierarchical Manager Wet-Ink Approvals",
    symptom: "Sizable workflow queues waiting on regional manager sign-off desks, especially during vacations or busy end-of-months.",
    rootCause: "Outdated compliance matrices that require manual management signatures for all accounts, regardless of risk category.",
    bprImpact: "Automation of approval matrices. Low/Standard-risk profiles are instantly auto-authorized. Exceptions are routed digitally with alerts.",
    severity: "High"
  }
];

/**
 * Before vs After Comparison Grid.
 */
export const comparisonMatrix: ComparisonRow[] = [
  {
    parameter: "Process Steps",
    beforeState: "10 Steps",
    afterState: "3 Steps",
    improvement: "70% Reduction",
    isPositive: true,
    metricType: "quality"
  },
  {
    parameter: "Processing Lead Time",
    beforeState: "5 - 7 Days",
    afterState: "4 Minutes",
    improvement: "99.9% Reduction",
    isPositive: true,
    metricType: "time"
  },
  {
    parameter: "Manual Operations",
    beforeState: "8 Manual Hand-offs",
    afterState: "0 (100% Automated)",
    improvement: "100% Reduction",
    isPositive: true,
    metricType: "quality"
  },
  {
    parameter: "Paperwork & Folders",
    beforeState: "100% Physical Forms & Scans",
    afterState: "0% Paper (Fully Digital e-KYC)",
    improvement: "100% Green / Paperless",
    isPositive: true,
    metricType: "quality"
  },
  {
    parameter: "Internal Operational Cost",
    beforeState: "$45.00 average cost",
    afterState: "$2.50 average cost",
    improvement: "94.4% Cost Saving",
    isPositive: true,
    metricType: "cost"
  },
  {
    parameter: "Data Transcription Errors",
    beforeState: "12% Typographical Error Rate",
    afterState: "< 0.1% Database Auto-Validated",
    improvement: "99.2% Quality Boost",
    isPositive: true,
    metricType: "quality"
  },
  {
    parameter: "Auditability & Tracking",
    beforeState: "Manual folder filing cabinet log",
    afterState: "Instant API immutable JSON audit log",
    improvement: "Perfect Regulatory Compliance",
    isPositive: true,
    metricType: "customer"
  },
  {
    parameter: "Customer Satisfaction (CSAT)",
    beforeState: "42% CSAT (Frustrated customers)",
    afterState: "94% CSAT (Delighted onboarding)",
    improvement: "+123% CSAT Increase",
    isPositive: true,
    metricType: "customer"
  }
];

/**
 * Core Performance Indicators.
 */
export const dashboardKPIs: KPI[] = [
  {
    title: "Cycle Time Reduction",
    valueBefore: "10,080 mins",
    valueAfter: "4 mins",
    percentageChange: "-99.9%",
    isPositive: true,
    description: "Total elapsed time from customer registration to active, transacting account state."
  },
  {
    title: "Operational Cost",
    valueBefore: "$45.00",
    valueAfter: "$2.50",
    percentageChange: "-94.4%",
    isPositive: true,
    description: "Direct labor, scanning, shipping, and storage overhead accrued per opened account."
  },
  {
    title: "Customer Satisfaction",
    valueBefore: "42%",
    valueAfter: "94%",
    percentageChange: "+123%",
    isPositive: true,
    description: "Net Promoter & CSAT post-onboarding score indicating customer delight."
  },
  {
    title: "FTE Resource Capacity",
    valueBefore: "100% Consumed",
    valueAfter: "5% (Exceptions only)",
    percentageChange: "-95.0%",
    isPositive: true,
    description: "Total branch and back-office staff hours consumed by routine account entries."
  }
];

/**
 * Comprehensive Academic/Professional Documentation Sections.
 */
export const academicDocumentation: DocSection[] = [
  {
    id: "doc1",
    title: "1. Problem Statement",
    paragraphs: [
      "In contemporary retail banking, the legacy customer onboarding and account-opening process represents a significant operational barrier. Rooted in mid-20th-century paradigms, traditional onboarding mandates extensive physical commutes, wet-ink handwritten applications, manual identity auditing, and decentralized management sign-offs.",
      "This outdated structure generates high transactional friction, long processing times (averaging 5 to 7 business days), and high customer drop-off rates exceeding 40%. Furthermore, manually transcribing handwritten application papers into legacy mainframe core banking systems introduces a high error rate (12%), incurring substantial administrative costs to rectify and exposing the financial institution to compliance risks.",
      "The current regulatory frameworks (KYC, AML) have historically been integrated into the workflow as manual roadblocks rather than frictionless background verification vectors. This results in high cost-to-serve statistics ($45 per account), degrading both the bank's profitability and its reputation in a hyper-competitive, digital-first fintech landscape."
    ]
  },
  {
    id: "doc2",
    title: "2. Project Objectives",
    paragraphs: [
      "The primary mandate of this modeling project is to establish a rigorous, quantifiable framework for reengineering the retail banking account-opening process by applying the core principles of Business Process Reengineering (BPR) pioneered by Michael Hammer and James Champy.",
      "Specific measurable objectives include: (1) Re-architecting the onboarding lifecycle to reduce elapsed processing times from 7 days to under 5 minutes; (2) Slashing average onboarding operational costs by over 90% (from $45 down to under $3 per account); (3) Eliminating physical paper consumption and courier overhead to achieve a 100% paperless digital onboarding process.",
      "(4) Enhancing compliance integrity with automatic government API watchlists and OCR verification to decrease input errors below 0.1%; and (5) Substantially raising customer satisfaction indices (CSAT) from a low 42% benchmark up to a world-class target of 94% or higher, thus capturing digital market share."
    ]
  },
  {
    id: "doc3",
    title: "3. Existing System Analysis (As-Is)",
    paragraphs: [
      "The 'As-Is' traditional banking system is built on a highly siloed, sequential, and manual architecture. The process spans 10 discrete steps, crossing multiple organizational domains (Front Branch, Operations, centralized HQ KYC, Underwriting, and Core Banking Systems).",
      "Analysis reveals that the process suffers from 'functional silo disease' where hand-offs account for 98% of the total cycle time. For example, the scan and transit queue between physical branches and central operations alone consumes 24 hours. The centralized KYC audit and credit scoring risk reviews operate in asynchronous batches, leading to a 72-hour delay queue.",
      "Because the system lacks single-point data entry, data is duplicated across 4 distinct terminals: the teller scanner database, compliance watchlist tool, credit underwriting system, and core ledger. This duplication multiplies transcription errors, slows throughput, and introduces multiple failure points where physical folders can get misplaced, creating GDPR and secure identity compliance vulnerabilities."
    ]
  },
  {
    id: "doc4",
    title: "4. Proposed Redesigned System (To-Be)",
    paragraphs: [
      "The redesigned 'To-Be' system represents a fundamental, radical clean-sheet restructuring. Rather than fixing or digitizing individual sub-processes, the reengineered workflow eliminates 7 of the 10 legacy steps, consolidating the remaining operations into a unified, instant 3-step digital journey.",
      "At the core of the redesigned system is an Automated API Integration Hub. Instead of commuting to a physical branch, the customer triggers onboarding self-service through a mobile app. Utilizing advanced optical character recognition (OCR), the system instantly scans and validates government identity cards, pre-populating fields automatically. Biometric facial recognition and live video face-matching run in real-time.",
      "Underwriters and compliance watchlists are replaced by instant Webhook API integrations. For 90% of standard-risk applicants, a central rules engine automatically evaluates eligibility criteria and instigates automated ledger setup. Account activation is immediate, and a virtual debit card is instantly provisioned to the client's smartphone wallet, delivering a zero-wait customer onboarding experience."
    ]
  },
  {
    id: "doc5",
    title: "5. BPR Methodology",
    paragraphs: [
      "This project utilizes the classic 5-stage Business Process Reengineering framework adapted specifically for commercial financial systems:",
      "1. Prepare & Focus: Define the business process boundary (Account Opening), secure executive sponsorship, and align reengineering goals with the bank's strategic digital transformation roadmap.",
      "2. Map & Analyze: Graph the legacy 'As-Is' workflow in detail, measure processing times, identify manual queue times (waste), locate functional silos, and identify core structural bottlenecks.",
      "3. Redesign (Clean-Sheet): Disregard the existing organizational chart and physical branch dependencies. Brainstorm a digital-first, customer-centric 'To-Be' process leveraging automation, parallel tasks, and direct database integrations.",
      "4. Prototype & Test: Implement a localized mock environment of the automated API orchestrator, OCR engines, and automated rule decision systems to validate latency and accuracy.",
      "5. Implement & Continuous Monitoring: Roll out the redesigned system to active channels. Measure real-world metrics against the baseline, continuously optimizing decision-engine rule thresholds to handle exceptions gracefully."
    ]
  },
  {
    id: "doc6",
    title: "6. Proposed System Architecture",
    paragraphs: [
      "The conceptual system architecture for the redesigned banking process consists of three main architectural tiers:",
      "1. User Interface Layer: React/Vite-powered lightweight web or mobile frontend. Manages secure document capture, biometric selfie streams, and responsive user feedback.",
      "2. API Orchestration & Integration Layer: The heart of the reengineered system. It intercepts the incoming payload and dispatches asynchronous parallel threads to government ID verification databases, instant credit scoring servers, and automated AML/Sanction lists checkers.",
      "3. Core Banking Ledger Layer: The secure relational backend core database. Upon receiving an approved payload, it instantly generates database schema records for the new account, triggers automated welcome emails, and registers virtual card tokens securely with debit payment networks."
    ]
  },
  {
    id: "doc7",
    title: "7. Advantages of Redesigned System",
    paragraphs: [
      "The BPR-driven account-opening model offers massive strategic advantages for both the bank and the end consumer:",
      "For the Bank: Slashing costs from $45 to $2.50 yields an instant increase in operational margins. Freeing branch staff from routine manual entries allows high-value human agents to focus on consultative financial advisory and complex lending products.",
      "For the Customer: Immediate onboarding means zero travel, zero paper forms, and zero waiting. Customers can transfigure from interested prospects into active bank transactors within 4 minutes.",
      "Compliance and Risk: Standardized automated checking guarantees 100% compliance coverage for all accounts. Every watchlist check, audit trail step, and database entry is logged immutably, ensuring flawless preparation for regulatory audits."
    ]
  },
  {
    id: "doc8",
    title: "8. Limitations of Proposed System",
    paragraphs: [
      "While the BPR-driven system introduces extraordinary efficiency improvements, a realistic implementation faces key architectural limitations:",
      "1. High Initial Capital Outlay: Designing and deploying resilient real-time API integrations, robust OCR modules, biometric recognition platforms, and modern middleware requires substantial upfront technology investment.",
      "2. Digital Divide Exclusion: Non-tech-savvy customer groups, elderly clients, or remote populations lacking smartphones or high-speed connectivity may struggle with fully automated digital onboarding.",
      "3. Algorithmic Bias Risk: Fully automated rule-engines and credit checks might systematically disadvantage specific demographic groups if training models contain underlying societal bias, requiring regular rule calibration audits."
    ]
  },
  {
    id: "doc9",
    title: "9. Future Scope of Research",
    paragraphs: [
      "The future scope of this reengineering framework aims to incorporate emerging next-generation technologies to further optimize process margins:",
      "1. Decentralized Identity (DID) & Blockchain: Utilizing secure blockchain ledgers for sovereign customer identities. Once verified at one credential provider, customers could open accounts across any allied financial institution in milliseconds with zero repeated verification checks.",
      "2. Generative AI Advisory: Using advanced large language models to analyze real-time customer behavior during onboarding to suggest hyper-personalized investment plans or custom credit options during the first active transaction.",
      "3. Graph Database Risk Profiling: Applying advanced graph-network database modeling to instantly map social and ownership connections, detecting intricate money-laundering clusters before they enter the system."
    ]
  },
  {
    id: "doc10",
    title: "10. Project Conclusion",
    paragraphs: [
      "Business Process Reengineering is not merely about incremental automation; it is about radical restructuring to achieve exponential leaps in performance. Applying BPR principles to the retail banking account-opening process proves that removing functional silos and manual desk queues yields an astounding 99.9% cycle-time compression and a 94.4% transaction cost savings.",
      "By replacing sequential physical steps with parallel automated API services, banking institutions can resolve the traditional tension between strict regulatory compliance and friction-free customer delight.",
      "This model acts as a strategic blueprint for modern commercial banks, proving that clean-sheet reengineering is the single most potent weapon to survive and flourish in the era of digital banking disruption."
    ]
  }
];
