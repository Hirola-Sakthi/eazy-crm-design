import Header4 from "@/components/headers/Header4";
import Footer1 from "@/components/footers/Footer1";
import VideoComponent from "@/components/homes/home-6/VideoComponent";
import SalesBillingHero1 from "@/components/innerpages/features/SalesBillingHero1";
import CollaborativePower from "@/components/innerpages/features/Collaborativepower";
import FeatureSlides from "@/components/innerpages/features/FeatureSlides";
import PaidFaster from "@/components/innerpages/features/Paidfaster";
import FinanceFaq1 from "@/components/innerpages/features/FinanceFaq1";
import CtaSellAndBilling1 from "@/components/innerpages/features/CtaSellAndBilling1";
import {
  Wallet,
  ShieldCheck,
  BarChart3,
  RefreshCcw,
  Bell,
  PiggyBank,
} from "lucide-react";

/* ─────────────────────────────────────────────────
   CollaborativePower data
──────────────────────────────────────────────────*/
const expenseSections = [
  {
    id: 1,
    tag: "Expense Entry",
    title: "Expense Submission",
    description:
      "Employees can submit individual or bulk expenses with detailed information and receipt uploads in just a few clicks. Each expense can include category, amount, date, and notes for full clarity. This ensures consistent data capture across the organisation while reducing the time spent on manual entry and follow-ups.",
    capabilities: [
      {
        number: 1,
        title: "Quick Expense Entry",
        detail:
          "Submit expenses in seconds with a clean, user-friendly interface that reduces effort and minimises the time employees spend on administrative tasks.",
      },
      {
        number: 2,
        title: "Bulk Upload Support",
        detail:
          "Add multiple expenses in one go, ideal for high-volume or backdated entries. This saves significant time for employees managing several transactions at once.",
      },
      {
        number: 3,
        title: "Detailed Data Capture",
        detail:
          "Capture category, amount, date, and notes for complete clarity and context. Structured data ensures finance teams have everything they need without chasing employees.",
      },
      {
        number: 4,
        title: "Receipt Attachment",
        detail:
          "Upload supporting documents to ensure every expense is properly validated. Attached receipts reduce disputes and speed up approval workflows.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 2,
    tag: "AI-Powered",
    title: "Receipt OCR",
    description:
      "Zuno AI automatically extracts key details such as amount, date, and merchant name from uploaded receipt images. The system pre-fills expense fields, requiring minimal user input. This eliminates manual data entry errors, speeds up submission, and ensures accurate financial records from the start.",
    capabilities: [
      {
        number: 1,
        title: "Auto Data Extraction",
        detail:
          "Instantly capture key details like amount, date, and merchant from receipts. AI-powered extraction removes the need for employees to type information manually.",
      },
      {
        number: 2,
        title: "Pre-Filled Expense Forms",
        detail:
          "Automatically populate fields, reducing manual typing and effort. Employees only need to review and confirm rather than entering data from scratch.",
      },
      {
        number: 3,
        title: "Error Reduction",
        detail:
          "Minimise human errors commonly caused by manual data entry. Accurate extracted data flows directly into your financial system without correction cycles.",
      },
      {
        number: 4,
        title: "Accurate Records",
        detail:
          "Ensure high-quality, structured data flows into your financial system. Consistent AI extraction means every record meets the same standard across the organisation.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 3,
    tag: "Classification",
    title: "Expense Categories",
    description:
      "Define custom expense categories like travel, meals, accommodation, utilities, or project-based costs. Every expense is tagged correctly at the time of submission. This enables better tracking, reporting, and policy enforcement while giving finance teams clear visibility into where money is being spent.",
    capabilities: [
      {
        number: 1,
        title: "Custom Category Setup",
        detail:
          "Define categories tailored to your business structure and reporting needs. Flexible configuration ensures the system works the way your organisation operates.",
      },
      {
        number: 2,
        title: "Standardised Classification",
        detail:
          "Ensure every expense is tagged correctly at the time of entry. Consistent classification makes reporting and audits significantly easier for finance teams.",
      },
      {
        number: 3,
        title: "Better Reporting",
        detail:
          "Enable detailed insights into spending patterns across categories. Granular data helps leadership make informed decisions about cost management.",
      },
      {
        number: 4,
        title: "Policy Alignment",
        detail:
          "Map categories to expense policies for better control and compliance. Built-in alignment reduces policy violations and the manual effort required to enforce rules.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 4,
    tag: "Travel Finance",
    title: "Trip Advance Requests",
    description:
      "Employees can request advances for business trips and later settle them against actual expenses incurred. All advances and settlements are linked for full transparency. This ensures proper tracking of company funds, avoids overpayments, and simplifies reconciliation for finance teams.",
    capabilities: [
      {
        number: 1,
        title: "Advance Request Creation",
        detail:
          "Allow employees to request funds before planned business travel. Structured requests give finance teams visibility and control before money is disbursed.",
      },
      {
        number: 2,
        title: "Linked Expense Settlement",
        detail:
          "Adjust advances against actual expenses for accurate reconciliation. Linked records eliminate manual matching and reduce the risk of unresolved balances.",
      },
      {
        number: 3,
        title: "Full Tracking Visibility",
        detail:
          "Monitor advance issuance, usage, and remaining balances in real time. Finance teams always know the status of outstanding advances without manual follow-ups.",
      },
      {
        number: 4,
        title: "Simplified Finance Handling",
        detail:
          "Streamline travel expense tracking and reduce reconciliation effort. Automated linking of advances and settlements saves hours of manual work each month.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 5,
    tag: "Reimbursement",
    title: "Mileage Tracking",
    description:
      "Log business travel distance and automatically calculate reimbursement based on predefined rates. Employees can submit mileage claims without manual calculations. This standardises reimbursements, ensures fairness, and reduces disputes related to travel expense claims.",
    capabilities: [
      {
        number: 1,
        title: "Distance Logging",
        detail:
          "Record travel distance easily for business-related journeys. Simple logging ensures employees capture every eligible trip without complicated processes.",
      },
      {
        number: 2,
        title: "Auto Reimbursement Calculation",
        detail:
          "Apply predefined rates to calculate payouts automatically. Instant calculations remove the need for manual computation and reduce errors in submitted claims.",
      },
      {
        number: 3,
        title: "Standardised Claims",
        detail:
          "Ensure uniform reimbursement policies across the organisation. Consistent application of rates eliminates discrepancies and builds employee trust.",
      },
      {
        number: 4,
        title: "Fair Compensation",
        detail:
          "Provide transparent and accurate reimbursements for employees. Clear calculations give employees confidence that their claims are handled correctly every time.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 6,
    tag: "On the Go",
    title: "Mobile-Friendly Access",
    description:
      "The Eazy CRM is fully responsive, allowing employees to submit expenses directly from their mobile browser without needing a separate app. This increases adoption, speeds up submissions, and ensures expenses are recorded in real time — even when employees are on the move.",
    capabilities: [
      {
        number: 1,
        title: "Browser-Based Access",
        detail:
          "Access the system directly from any mobile browser without installation. Zero-install access removes friction and ensures every employee can get started immediately.",
      },
      {
        number: 2,
        title: "On-the-Go Submissions",
        detail:
          "Capture and submit expenses instantly while traveling or working remotely. Real-time submissions mean nothing is forgotten or delayed until employees return to the office.",
      },
      {
        number: 3,
        title: "Responsive Design",
        detail:
          "Optimised interface for seamless experience across all devices. A consistent experience across mobile, tablet, and desktop ensures usability for every employee.",
      },
      {
        number: 4,
        title: "Higher Adoption",
        detail:
          "Simple, accessible design encourages consistent usage across teams. When the tool is easy to use, employees are far more likely to submit expenses on time.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
];

/* ─────────────────────────────────────────────────
   FeatureSlides data
──────────────────────────────────────────────────*/
const approvalSlides = [
  {
    title: "Multi-Level Approvals",
    lead: "Set up multi-level approval chains based on expense amount, category, department, or project. High-value expenses can require additional layers of approval before being cleared. This ensures every expense is reviewed by the appropriate authority, reducing risk and enforcing financial discipline across the organisation.",
    bullets: [
      "Configure approval chains based on amount, category, or department",
      "Enable multiple approval levels for high-value expenses",
      "Route expenses to appropriate authorities automatically",
      "Ensure every expense is properly reviewed before approval",
      "Enforce financial discipline across the organisation",
    ],
    img: "https://picsum.photos/1200/1200?random=10",
  },
  {
    title: "Policy Enforcement",
    lead: "Define expense policies and limits within the system, and automatically flag out-of-policy claims at the time of submission. Violations are highlighted before reaching approvers. This reduces back-and-forth, speeds up approvals, and ensures employees follow company guidelines without manual intervention.",
    bullets: [
      "Set configurable expense limits per category, role, or department",
      "Auto-flag out-of-policy claims at submission",
      "Highlight violations before they reach approvers",
      "Reduce back-and-forth and speed up approvals",
      "Enforce company guidelines without manual intervention",
    ],
    img: "https://picsum.photos/1200/1200?random=11",
  },
  {
    title: "Duplicate Detection",
    lead: "The system automatically checks for duplicate expenses by comparing key fields like amount, date, and merchant. Suspicious entries are flagged instantly for review. This helps prevent fraudulent claims and accidental duplicate submissions, protecting your business from unnecessary financial loss.",
    bullets: [
      "Detect duplicate expenses using amount, date, and merchant",
      "Flag suspicious or repeated claims instantly",
      "Prevent fraudulent expense submissions",
      "Avoid accidental duplicate reimbursements",
      "Protect business from financial leakage",
    ],
    img: "https://picsum.photos/1200/1200?random=12",
  },
  {
    title: "Approval Notifications",
    lead: "Approvers receive instant notifications when expenses are submitted, pending, approved, or rejected. Alerts are delivered through in-app notifications and reminders. This ensures timely action, reduces approval delays, and keeps the entire workflow moving efficiently.",
    bullets: [
      "Send instant alerts for submitted and pending approvals",
      "Notify users on approval, rejection, or updates",
      "Deliver reminders to prevent approval delays",
      "Keep approvers informed in real time",
      "Ensure faster decision-making and workflow movement",
    ],
    img: "https://picsum.photos/1200/1200?random=13",
  },
  {
    title: "Expense Reports",
    lead: "Group multiple expenses into structured reports for bulk review and approval. Managers can evaluate related expenses together instead of approving them individually. This improves efficiency, saves time, and provides better context for decision-making — especially for travel or project-based expenses.",
    bullets: [
      "Group multiple expenses into structured reports",
      "Enable bulk approval for related expense entries",
      "Provide better context for review and decision-making",
      "Simplify approvals for travel or project expenses",
      "Improve efficiency and reduce approval time",
    ],
    img: "https://picsum.photos/1200/1200?random=14",
  },
  {
    title: "Rejection Workflow",
    lead: "If an expense is rejected, it is returned to the employee with comments and required corrections. Employees can update and resubmit without starting from scratch. This creates a smooth feedback loop, reduces confusion, and ensures all expenses meet policy requirements before final approval.",
    bullets: [
      "Return rejected expenses with comments and reasons",
      "Allow employees to edit and resubmit easily",
      "Avoid restarting the submission process from scratch",
      "Ensure clarity in corrections and expectations",
      "Create a smooth and transparent approval cycle",
    ],
    img: "https://picsum.photos/1200/1200?random=15",
  },
];

/* ─────────────────────────────────────────────────
   PaidFaster data
──────────────────────────────────────────────────*/
const paidFasterImages = [
  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200",
  "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200",
  "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1200",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200",
];

const paidFasterFeatures = [
  {
    icon: Wallet,
    badge: "Reimbursement",
    title: "Fast Reimbursements",
    desc: "Process employee reimbursements quickly with structured workflows that move claims from submission to payment without delays. Finance teams get full visibility into pending payouts, ensuring employees are reimbursed accurately and on time — every time.",
    feats: [
      "Streamlined reimbursement approval workflow",
      "Clear visibility into pending and processed claims",
      "Reduce average reimbursement turnaround time",
      "Minimise back-and-forth between employees and finance",
      "Ensure accurate payout amounts every time",
      "Improve employee trust and satisfaction",
    ],
    floatLabel: "Faster payouts",
    floatSub: "Zero delays in processing",
  },
  {
    icon: ShieldCheck,
    badge: "Compliance",
    title: "Policy Compliance",
    desc: "Automatically enforce expense policies at the point of submission. Out-of-policy claims are flagged instantly, reducing violations before they reach approvers. This ensures every expense aligns with company guidelines without requiring manual review at every step.",
    feats: [
      "Auto-enforce expense policies on submission",
      "Instant flagging of out-of-policy claims",
      "Reduce policy violations across the organisation",
      "Eliminate manual compliance checks",
      "Maintain consistent standards across all departments",
      "Improve audit readiness and financial governance",
    ],
    floatLabel: "Zero violations",
    floatSub: "Policy enforced automatically",
  },
  {
    icon: BarChart3,
    badge: "Analytics",
    title: "Spend Analytics",
    desc: "Get real-time visibility into employee spending with detailed reports broken down by category, department, project, or time period. Identify spending patterns, spot anomalies early, and make informed decisions to keep costs under control.",
    feats: [
      "Real-time spend visibility by category and department",
      "Identify high-spend areas and anomalies instantly",
      "Custom reports for leadership and finance teams",
      "Track spending trends over time",
      "Support data-driven cost control decisions",
      "Export reports for audits and financial reviews",
    ],
    floatLabel: "Full visibility",
    floatSub: "Spend data in real time",
  },
  {
    icon: RefreshCcw,
    badge: "Reconciliation",
    title: "Auto Reconciliation",
    desc: "Automatically match submitted expenses against advances, budgets, and payment records to eliminate manual reconciliation work. Every transaction is cross-referenced and settled accurately, saving finance teams hours of effort every month.",
    feats: [
      "Auto-match expenses against advances and budgets",
      "Eliminate manual reconciliation effort",
      "Ensure every transaction is accurately settled",
      "Reduce unresolved balances and open items",
      "Save finance teams hours of reconciliation work",
      "Maintain clean and accurate financial records",
    ],
    floatLabel: "100% matched",
    floatSub: "Reconciled automatically",
  },
  {
    icon: Bell,
    badge: "Alerts",
    title: "Budget Alerts",
    desc: "Set budget limits at the department, project, or category level and receive automatic alerts when thresholds are approached or exceeded. Stay ahead of overspending with proactive notifications that keep your financial plans on track.",
    feats: [
      "Set budget limits by department, project, or category",
      "Automatic alerts when budgets are near or exceeded",
      "Proactive overspend prevention",
      "Real-time budget utilisation tracking",
      "Customisable threshold notifications",
      "Improve financial planning and cost discipline",
    ],
    floatLabel: "Overspend prevented",
    floatSub: "Alerts before limits hit",
  },
  {
    icon: PiggyBank,
    badge: "Savings",
    title: "Cost Optimisation",
    desc: "Use expense data to identify cost-saving opportunities across the organisation. Spot duplicate vendors, unnecessary recurring expenses, and overspent categories. Make informed decisions that reduce waste and improve overall financial efficiency.",
    feats: [
      "Identify duplicate vendors and redundant spend",
      "Highlight unnecessary recurring expenses",
      "Pinpoint overspent categories for review",
      "Support strategic cost reduction decisions",
      "Improve overall financial efficiency",
      "Build a culture of cost awareness across teams",
    ],
    floatLabel: "Costs reduced",
    floatSub: "Smart savings identified",
  },
];

/* ─────────────────────────────────────────────────
   Page
──────────────────────────────────────────────────*/
const metadata = {
  title: "Expense Management Software India — AI Receipt OCR | The Eazy CRM",
  description:
    "Track, approve, and reimburse business expenses with The Eazy CRM. AI receipt OCR, multi-level approvals, budget monitoring, and duplicate detection — all built in.",
};

export default function ExpenseManagement() {
  return (
    <>
      {/* <MetaComponent meta={metadata} /> */}
      <div className="">
        <Header4 />
        <div id="wrapper" className="wrap">
          <SalesBillingHero1 />

          <CollaborativePower
            sections={expenseSections}
            ctaLabel="Learn More"
            capabilitiesHeading="Key Capabilities"
            layout="alternate"
            // we have two more layout that can be used as changing layout name to  (all-left)   and (all-right)
          />

          <FeatureSlides
            slides={approvalSlides}
            ctaLabel="Learn More"
            layout="alternate"
            // we have total 4 more   that can be used as changing layout name to  (all-left) ,(all-right) ,(content-only),(image-only)
          />

          <PaidFaster
            eyebrow="Billing Intelligence Platform"
            headline={
              <>
                Get Paid Faster.
                <br />
                <em>Track Every Rupee.</em>
              </>
            }
            sub="End-to-end billing infrastructure..."
            features={paidFasterFeatures}
            featureImages={paidFasterImages}
          />

           
        </div>
        <Footer1 />
      </div>
    </>
  );
}
