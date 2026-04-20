import Header4 from "@/components/headers/Header4";

import Footer1 from "@/components/footers/Footer1";
import MetaComponent from "@/components/common/MetaComponent";
import PurchaseHero from "@/components/ReusableComponents/PurchaseHero";
import PurchaseFeatures from "@/components/ReusableComponents/PurchaseFeatures";
import VerticalFeatureSlide from "@/components/ReusableComponents/VerticalFeatureSlides";
import VendorPurchaseManagement from "@/components/ReusableComponents/VendorPurchaseMangement";
import {
  RefreshCw,
  Landmark,
  DollarSign,
  Scale,
  History,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const metadata = {
  title:
    "Accounting Software India — CRM with Finance Management | The Eazy CRM",
  description:
    "Complete double-entry accounting inside your CRM. GST-compliant, bank reconciliation, P&L, balance sheet, and AR/AP management — all in The Eazy CRM.",
};

const Accounting_HERO_STATS = [
  ["100%", "Double-Entry"],
  ["Auto", "Journal Posting"],
  ["Real-Time", "Ledger Sync"],
];

const Account_FEATURES = [
  {
    title: "Chart of Accounts — Structured Financial Classification",
    desc: "Create and manage a structured chart of accounts with categories such as assets, liabilities, equity, revenue, and expenses.",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
    bullets: [
      "Custom account structure across assets, liabilities, equity, revenue, and expenses",
      "Flexible configuration to match your business model",
      "Standardised classification for every transaction",
      "Scalable framework — expand accounts as your business grows",
      "Accurate reporting base for financial statements and analysis",
      "Strong foundation for all accounting activities and operations",
    ],
  },
  {
    title: "Journal Entries — Complete Double-Entry Accounting",
    desc: "Record all financial transactions using double-entry accounting with detailed line items, attachments, and audit trails.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    bullets: [
      "Double-entry accounting with balanced debit and credit transactions",
      "Detailed line items for granular transaction clarity",
      "Attachment support — link documents and proofs to each entry",
      "Audit-ready tracking with a full trail of all financial activities",
      "Error-free bookkeeping for complete accuracy and transparency",
      "Simplified audits with complete documentation at every step",
    ],
  },
  {
    title: "General Ledger — Account-Level Transaction History",
    desc: "Access a complete record of all transactions at the account level with drill-down capability.",
    img: "https://images.unsplash.com/photo-1581090700227-4c4c6c3e7b7b",
    bullets: [
      "Account-level tracking organised by individual accounts",
      "Drill-down capability into detailed entries behind every transaction",
      "Real-time updates reflected instantly across the ledger",
      "Quick discrepancy identification for anomalies and inconsistencies",
      "Comprehensive history of all financial movements",
      "Empowers finance teams to analyse and maintain accurate records",
    ],
  },
  {
    title: "Financial Year Management — Controlled Accounting Periods",
    desc: "Easily manage financial years by creating, opening, closing, and locking accounting periods.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    bullets: [
      "Flexible period setup — create and manage financial years per regulations",
      "Open and close cycles to control when transactions are recorded",
      "Period locking to prevent changes to closed financial periods",
      "Compliance alignment with statutory reporting requirements",
      "Structured reporting with clean and organised financial timelines",
      "Better control over accounting operations across the organisation",
    ],
  },
  {
    title: "Invoice-Journal Integration — Automated Posting",
    desc: "Automatically generate journal entries for every invoice, credit note, or financial transaction.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    bullets: [
      "Auto journal creation for invoices and transactions instantly",
      "Real-time sync to keep billing and accounting fully aligned",
      "Eliminate manual posting and repetitive accounting tasks",
      "Error reduction for consistency across financial records",
      "Faster financial processing across all finance workflows",
      "Always up-to-date records with zero manual intervention",
    ],
  },
  {
    title: "Default Account Mapping — Automated Financial Workflows",
    desc: "Configure default mappings between transaction types and chart of accounts for automatic posting.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    bullets: [
      "Predefined mappings linking transaction types to ledger accounts",
      "Automated posting to reduce manual selection during entry creation",
      "Consistency across records with uniform accounting treatment",
      "Scalable workflows to handle high transaction volumes with ease",
      "Improved accuracy with minimised errors in account classification",
      "Streamlined accounting workflows that maintain accuracy at scale",
    ],
  },
];

const VERTICAL_SLIDES = [
  {
    title: "Trial Balance — Validate Financial Accuracy Instantly",
    description:
      "Generate a real-time trial balance that reflects all ledger entries up to any selected date. Ensure that total debits and credits are always balanced, helping you quickly validate financial accuracy. This report serves as the foundation for all major financial statements and simplifies audit preparation.",
    desc: [
      "Generate trial balance for any selected date",
      "Ensure total debits and credits are always balanced",
      "Validate financial accuracy instantly",
      "Identify discrepancies quickly for correction",
      "Serve as the base for financial statements and audits",
    ],
    img: "https://picsum.photos/1200/1200?random=1",
  },
  {
    title: "Balance Sheet — Complete Snapshot of Financial Position",
    description:
      "Get a complete snapshot of your financial position with assets, liabilities, and equity clearly presented. The balance sheet updates automatically as transactions occur, giving you an accurate view of your business health at any time — supporting strategic planning and financial analysis.",
    desc: [
      "View assets, liabilities, and equity in one place",
      "Auto-updates as transactions are recorded",
      "Accurate business health snapshot at any time",
      "Support strategic planning and financial analysis",
      "Always reflect the true financial position of your business",
    ],
    img: "https://picsum.photos/1200/1200?random=2",
  },
  {
    title: "Income Statement — Track Profitability Over Time",
    description:
      "Track your business performance with a detailed income statement showing revenue, expenses, and net income. Monitor profitability over time and identify areas for cost control or revenue growth — helping stakeholders understand overall financial performance clearly.",
    desc: [
      "Track revenue, expenses, and net income clearly",
      "Monitor profitability over specific time periods",
      "Identify cost control and growth opportunities",
      "Analyse financial performance trends",
      "Provide clear insights for stakeholders",
    ],
    img: "https://picsum.photos/1200/1200?random=3",
  },
  {
    title: "Cash Flow Statement — Understand How Cash Moves",
    description:
      "Understand how cash moves through your business with categorised cash flow reports across operating, investing, and financing activities. Manage liquidity, ensure sufficient cash to run operations, and make informed financial decisions with confidence.",
    desc: [
      "Monitor operating, investing, and financing cash flows",
      "Understand how cash moves across the business",
      "Ensure sufficient liquidity for daily operations",
      "Identify cash shortages or surplus early",
      "Support better financial planning and decisions",
    ],
    img: "https://picsum.photos/1200/1200?random=4",
  },
  {
    title: "Profit & Loss — Evaluate Business Performance",
    description:
      "Analyse monthly or periodic profit and loss with a clear breakdown of income, expenses, and purchases. Identify trends, monitor profitability, and evaluate business performance over time — helping business owners make data-driven financial decisions.",
    desc: [
      "Analyse income, expenses, and profit over time",
      "Track monthly or periodic financial performance",
      "Identify trends and performance gaps",
      "Evaluate overall business profitability",
      "Support data-driven financial decisions",
    ],
    img: "https://picsum.photos/1200/1200?random=5",
  },
  {
    title: "Accounts Receivable — Track Outstanding Customer Payments",
    description:
      "Track all outstanding customer payments with detailed aging reports and customer statements. Identify overdue invoices and forecast incoming cash flow — helping improve collections, reduce delays, and maintain a healthy cash position.",
    desc: [
      "Track all outstanding customer invoices",
      "View aging reports by due date categories",
      "Identify overdue payments quickly",
      "Forecast incoming cash flow accurately",
      "Improve collections and reduce delays",
    ],
    img: "https://picsum.photos/1200/1200?random=6",
  },
  {
    title: "Accounts Payable — Manage Vendor Bills & Obligations",
    description:
      "Manage vendor bills and track payment obligations with AP aging reports. Stay on top of due payments, avoid penalties, and maintain strong vendor relationships — ensuring better financial planning and smoother business operations.",
    desc: [
      "Track all vendor bills and payment obligations",
      "View aging reports for due payments",
      "Avoid late fees with timely payment tracking",
      "Maintain strong vendor relationships",
      "Improve cash flow planning and control",
    ],
    img: "https://picsum.photos/1200/1200?random=7",
  },
];

const VENDOR_FEATURES = [
  {
    icon: RefreshCw,
    tag: "Bank Reconciliation",
    image: "/assets/images/bank-reconciliation/bank-reconciliation.avif",
    headline: "Accurate Books, Every Month",
    description:
      "Reconcile your bank statements with CRM transactions using a structured 6-step process — import, auto-match, manual match, review, adjust, and finalize. Automatically identify matching entries and flag discrepancies. This ensures accurate financial records, reduces manual effort, and simplifies month-end closing processes.",
    points: [
      "Import bank statements and transaction data easily",
      "Auto-match transactions with intelligent detection",
      "Manually match unmatched or complex entries",
      "Identify and flag discrepancies instantly",
      "Simplify month-end closing with structured reconciliation",
    ],
  },
  {
    icon: Landmark,
    tag: "Multiple Bank Accounts",
    image: "/assets/images/bank-reconciliation/multiple-bank-accounts.avif",
    headline: "Centralised Control Over All Accounts",
    description:
      "Manage multiple bank accounts from a single platform with full visibility into balances and transactions. Import and export bank statements easily, and track account-wise financial activity. This helps businesses handle complex banking operations efficiently while maintaining centralised control.",
    points: [
      "Manage multiple bank accounts from one platform",
      "Track balances and transactions account-wise",
      "Import and export bank statements seamlessly",
      "Gain full visibility into banking activities",
      "Handle complex financial operations with ease",
    ],
  },
  {
    icon: DollarSign,
    tag: "Exchange Rates",
    image: "/assets/images/bank-reconciliation/exchange-rates.avif",
    headline: "Seamless Multi-Currency Management",
    description:
      "Manage multiple currencies with automatic exchange rate updates and conversions. Record transactions in different currencies while maintaining INR as the base currency. This ensures accurate financial reporting and simplifies global business operations without manual calculations.",
    points: [
      "Auto-update exchange rates for global transactions",
      "Record transactions in multiple currencies",
      "Maintain INR as the base reporting currency",
      "Ensure accurate currency conversions automatically",
      "Simplify international financial operations",
    ],
  },
  {
    icon: Scale,
    tag: "Closing Balances",
    image: "/assets/images/bank-reconciliation/closing-balances.avif",
    headline: "Period-End Accuracy, Automatically",
    description:
      "Automatically calculate closing balances for each financial period based on all recorded transactions. Ensure accurate carry-forward values for the next period. This helps maintain consistency in financial records and simplifies reporting and reconciliation processes.",
    points: [
      "Auto-calculate closing balances for each period",
      "Ensure accurate carry-forward to the next cycle",
      "Reflect all transactions in final balances",
      "Maintain consistency across financial reports",
      "Simplify reconciliation and reporting processes",
    ],
  },
  {
    icon: History,
    tag: "Reconciliation History",
    image: "/assets/images/bank-reconciliation/reconciliation-history.avif",
    headline: "Complete Audit-Ready Records",
    description:
      "Maintain a complete history of all reconciliation activities, including past matches, adjustments, and final reports. This ensures transparency and allows teams to review previous reconciliations easily. It also supports audit readiness and improves financial accountability.",
    points: [
      "Maintain records of all reconciliation activities",
      "Track past matches, adjustments, and reports",
      "Review historical reconciliations anytime",
      "Ensure transparency across financial operations",
      "Stay audit-ready with complete documentation",
    ],
  },
  {
    icon: ShieldCheck,
    tag: "Audit Logs",
    image: "/assets/images/bank-reconciliation/audit-logs.avif",
    headline: "Full Traceability for Every Transaction",
    description:
      "Track every financial transaction and system action with detailed audit logs. Capture who made changes, what was modified, and when it occurred. This ensures compliance, improves transparency, and builds trust in your financial data.",
    points: [
      "Track every transaction and system activity",
      "Record user actions with timestamps",
      "Monitor changes made to financial data",
      "Ensure compliance with audit requirements",
      "Build trust with complete traceability",
    ],
  },
];
export default function AccountAndFinance() {
  return (
    <>
      <MetaComponent meta={metadata} />
      {/* <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready"> */}

      <div className="">
        {" "}
        <Header4 />
        <div id="wrapper" className="wrap">
          <PurchaseHero
            badge=" Accounting & Finance"
            titleLine1="Complete Accounting & Finance"
            titleLine2="Management Inside Your CRM"
            subtitle=" Running your CRM and accounting in separate systems keeps your
            revenue data out of sync. Eazy CRM's built-in accounting module
            connects journal entries, bank reconciliation, P&L statements, and
            GST reports — always current, always tied to your sales data."
            stats={Accounting_HERO_STATS}
            ctaLabel=""
            ctaHref="#"
            showBadge={true}
            showStats={true}
            showParticles={true}
            showScrollHint={true}
            showGlows={true}
            showGrid={true}
          />

          <PurchaseFeatures
            features={Account_FEATURES}
            sectionBadge="Module Overview"
            sectionTitle="Purchase Management"
            sectionSubtitle="Everything your team needs to control, track, and optimise procurement."
            ctaLabel="Learn More"
            layout="alternate"
          />

          <VerticalFeatureSlide
            slides={VERTICAL_SLIDES}
            showHeader={true}
            headerTitle={
              <>
                Financial Reports That{" "}
                <span className="vertical-feature-slide-highlight-quote">
                  &nbsp;Update in Real Time&nbsp;
                </span>
                <br />
                Accuracy Before{" "}
                <span className="vertical-feature-slide-highlight-brand">
                  Always Current{" "}
                </span>
              </>
            }
            headerParagraph="Make confident financial decisions with real-time, automaticallyupdated reports. The Eazy CRM  transforms your accounting data into clear, actionable insights helping you track performance, monitor cash flow, and stay financially healthy without relying on manual spreadsheets."
            showDescription={true}
            showBullets={true}
            showCta={false}
            showProgressDots={true}
          />
          <VendorPurchaseManagement
            features={VENDOR_FEATURES}
            showHeader={true}
            eyebrow="Bank Reconciliation &amp; Multi-Currency"
            title="Complete Financial Control"
            subtitle="Ensure your financial records match your bank statements with
            seamless reconciliation, while managing global transactions with
            built-in multi-currency support. Eazy CRM simplifies complex
            financial operations, improves accuracy, and gives you complete
            control over your cash flow across multiple accounts and currencies."
          />
        </div>
        <Footer1 />
      </div>
    </>
  );
}
