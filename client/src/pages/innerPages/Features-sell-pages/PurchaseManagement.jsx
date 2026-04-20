import Header4 from "@/components/headers/Header4";
import Footer1 from "@/components/footers/Footer1";
import VideoComponent from "@/components/homes/home-6/VideoComponent";
 import CtaPurchaseManagement from "@/components/innerpages/features/CtaPurchaseManagement";
import PurchaseHero from "@/components/ReusableComponents/PurchaseHero";
import PurchaseFeatures from "@/components/ReusableComponents/PurchaseFeatures";
import VerticalFeatureSlide from "@/components/ReusableComponents/VerticalFeatureSlides";
import { FileText, CreditCard, BookOpen, BarChart2, Clock } from "lucide-react";
import VendorPurchaseManagement from "@/components/ReusableComponents/VendorPurchaseMangement";

const PURCHASE_FEATURES = [
  {
    title: "Purchase Orders — Structured & GST-Compliant Procurement",
    desc: "Create detailed purchase orders with item-level breakdowns, tax calculations, delivery timelines, and payment terms.",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
    bullets: [
      "Item-level PO creation with quantities, pricing, and specifications",
      "Automatic tax and pricing calculations for financial accuracy",
      "Defined delivery timelines to align vendor expectations",
      "Multi-level approval workflows for control and compliance",
      "Structured POs for clear and professional vendor communication",
      "Real-time order status tracking and visibility",
    ],
  },
  {
    title: "Purchase Requisitions — Controlled Internal Request Flow",
    desc: "Enable teams to raise purchase requests through a structured and approval-driven workflow before converting them into purchase orders.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    bullets: [
      "Structured request submission with items, quantities, and purpose",
      "Defined approval stages — submission, review, and authorisation",
      "Controlled PO conversion from approved requisitions only",
      "Prevention of unauthorised purchases at every stage",
      "Demand-driven procurement aligned with business needs",
      "Full approval visibility for complete accountability",
    ],
  },
  {
    title: "Blanket Purchase Orders — Long-Term Vendor Agreements",
    desc: "Establish long-term purchase agreements with vendors using predefined pricing, quantities, and terms.",
    img: "https://images.unsplash.com/photo-1581090700227-4c4c6c3e7b7b",
    bullets: [
      "Predefined pricing and terms for consistent procurement",
      "Flexible release orders against a single blanket agreement",
      "Eliminate repetitive PO creation for recurring requirements",
      "Leverage long-term commitments for better vendor negotiations",
      "Streamlined recurring procurement with structured agreements",
      "Track utilisation against committed quantities and values",
    ],
  },
  {
    title: "Vendor Management — Centralised Vendor Intelligence",
    desc: "Maintain complete vendor profiles with contact details, pricing agreements, transaction history, and performance metrics.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    bullets: [
      "Comprehensive vendor profiles with contact and business info",
      "Pricing agreement tracking for accurate procurement",
      "Complete purchase and payment transaction history per vendor",
      "Performance monitoring — delivery timelines and quality metrics",
      "Cost variation analysis to identify pricing trends over time",
      "Data-driven insights to improve long-term partnerships",
    ],
  },
  {
    title: "Purchase Order Approval — Multi-Level Control",
    desc: "Configure multi-level approval workflows based on purchase value, category, or department.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    bullets: [
      "Rule-based approval routing by amount, category, or department",
      "Sequential multi-level authorisation for high-value purchases",
      "Spend control and governance aligned with budgets and policies",
      "Risk reduction before unauthorised purchases are processed",
      "Clear audit trail of who approved each purchase and when",
      "Scalable approval hierarchies across departments and locations",
    ],
  },
  {
    title: "PO Templates — Faster, Standardised Purchasing",
    desc: "Create reusable purchase order templates for frequently procured items or vendors.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    bullets: [
      "Reusable PO templates for quick and repeated use",
      "Auto-fill predefined fields, rates, and terms",
      "Generate purchase orders in seconds instead of minutes",
      "Standardised structure and format across every order",
      "Pre-configured templates to minimise manual data entry errors",
      "Improved team productivity with minimal effort required",
    ],
  },
];

const PURCHASE_HERO_STATS = [
  ["100%", "GST Compliant"],
  ["Auto", "3-Way Matching"],
  ["Real-Time", "Inventory Sync"],
];

const metadata = {
  title:
    "Career || Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
};

// vertical slides

const VERTICAL_SLIDES = [
  {
    title: "Goods Receipt Note (GRN) — Verify Every Delivery",
    description:
      "Record every incoming shipment with a detailed Goods Receipt Note linked directly to the purchase order. Capture quantities received, partial deliveries, batch details, and delivery conditions — forming the foundation for accurate inventory updates and vendor verification.",
    desc: [
      "Record received goods against corresponding purchase orders",
      "Capture quantities, partial deliveries, and item details",
      "Track batch information and delivery conditions",
      "Compare received vs ordered quantities for accuracy",
      "Ensure proper inventory updates and verification",
    ],
    img: "https://picsum.photos/1200/1200?random=1",
  },
  {
    title: "Three-Way Matching — Eliminate Payment Errors",
    description:
      "Automatically match the Purchase Order, Goods Receipt Note, and Vendor Invoice before approving any payment. If discrepancies are detected, they are flagged instantly for review — preventing overbilling, duplicate payments, and costly financial errors.",
    desc: [
      "Match PO, GRN, and vendor invoice automatically",
      "Validate quantities, pricing, and tax details across documents",
      "Detect and flag discrepancies instantly for review",
      "Prevent overbilling and duplicate payments",
      "Ensure accurate and controlled vendor payment processing",
    ],
    img: "https://picsum.photos/1200/1200?random=2",
  },
  {
    title: "Quality Inspection — Ensure Only Approved Stock Enters Inventory",
    description:
      "Add a quality check layer to your procurement process by recording inspection results for every received batch. Mark items as accepted, rejected, or partially approved based on quality standards — ensuring defective goods never enter your inventory.",
    desc: [
      "Record inspection results for every received batch",
      "Mark items as accepted, rejected, or partially approved",
      "Prevent defective or non-compliant goods from entering inventory",
      "Protect operations and maintain consistent product quality",
    ],
    img: "https://picsum.photos/1200/1200?random=3",
  },
  {
    title: "Purchase Returns — Handle Vendor Returns Seamlessly",
    description:
      "Easily return damaged, incorrect, or excess goods to vendors directly from the system. Link returns to the original GRN and PO for full traceability — simplifying the return process and keeping both inventory and financial records aligned.",
    desc: [
      "Create returns for damaged, incorrect, or excess goods",
      "Link returns to original PO and GRN for full traceability",
      "Automatically adjust inventory on returned items",
      "Maintain accurate documentation for vendor communication",
      "Keep financial and stock records aligned",
    ],
    img: "https://picsum.photos/1200/1200?random=4",
  },
  {
    title: "Vendor Debit Notes — Accurate Financial Adjustments",
    description:
      "Generate vendor debit notes automatically when returns or discrepancies occur. Adjust vendor balances and invoices without manual calculations — ensuring your financial records remain accurate and transparent.",
    desc: [
      "Generate debit notes for returns or discrepancies",
      "Automatically adjust vendor balances and invoices",
      "Link debit notes to PO, GRN, and vendor bills",
      "Maintain clear documentation for vendor communication",
      "Ensure accurate and transparent financial records",
    ],
    img: "https://picsum.photos/1200/1200?random=5",
  },
  {
    title: "Stock Auto-Update — Real-Time Inventory Accuracy",
    description:
      "Once a GRN is approved, inventory levels update automatically in real time. Stock quantities, batch records, and warehouse balances are instantly reflected across the system — eliminating manual stock entry and ensuring your inventory always matches physical stock.",
    desc: [
      "Automatically update inventory on GRN approval",
      "Reflect stock quantities in real time across warehouses",
      "Update batch records and stock valuation instantly",
      "Eliminate manual stock entry and reduce errors",
      "Ensure inventory always matches physical stock",
    ],
    img: "https://picsum.photos/1200/1200?random=6",
  },
];

const VENDOR_FEATURES = [
  {
    icon: FileText,
    tag: "Vendor Bills",
    image: "/assets/images/vendor-bills/invoice-recording.avif",
    headline: "Accurate Invoice Recording",
    description:
      "Record vendor invoices directly against purchase orders and GRNs with full GST breakdown, tax components, and line-item validation. Every bill is linked to its source documents for complete traceability.",
    points: [
      "Record vendor invoices linked to PO and GRN",
      "Capture GST breakdown with tax components accurately",
      "Validate line items against ordered and received quantities",
      "Maintain full traceability across procurement documents",
      "Eliminate duplicate data entry and simplify audits",
    ],
  },
  {
    icon: CreditCard,
    tag: "Payment Tracking",
    image: "/assets/images/vendor-bills/payment-tracking.avif",
    headline: "Full Visibility of Outflows",
    description:
      "Track every payment made to vendors, whether partial or full, along with payment method, date, and reference details. Payments are automatically linked to the corresponding vendor bills.",
    points: [
      "Track full and partial payments against vendor bills",
      "Capture payment method, date, and reference details",
      "Link payments directly to corresponding invoices",
      "Monitor outstanding liabilities in real time",
      "Prevent missed or duplicate payments",
    ],
  },
  {
    icon: BookOpen,
    tag: "Vendor Ledger",
    image: "/assets/images/vendor-bills/vendor-ledger.avif",
    headline: "Real-Time Financial History",
    description:
      "Maintain a complete ledger for each vendor with all credits, debits, invoices, payments, and adjustments recorded in one place. Every transaction updates the ledger automatically.",
    points: [
      "Maintain complete credit and debit history for each vendor",
      "Record invoices, payments, and adjustments in one place",
      "Update vendor balances automatically in real time",
      "Enable quick reconciliation of vendor accounts",
      "Ensure transparency in all vendor financial transactions",
    ],
  },
  {
    icon: BarChart2,
    tag: "Purchase Analytics",
    image: "/assets/images/vendor-bills/purchase-analytics.avif",
    headline: "Data-Driven Procurement Decisions",
    description:
      "Gain insights into total purchase volume, vendor-wise spend, category-wise expenses, and procurement trends over time. Visual dashboards help identify cost patterns and optimisation opportunities.",
    points: [
      "Analyse total purchase volume and spending trends",
      "Track vendor-wise and category-wise expenses",
      "Identify cost patterns and optimisation opportunities",
      "Use visual dashboards for better decision-making",
      "Improve budgeting and vendor negotiation strategies",
    ],
  },
  {
    icon: Clock,
    tag: "AP Aging Report",
    image: "/assets/images/vendor-bills/ap-aging-report.avif",
    headline: "Stay Ahead of Due Payments",
    description:
      "Track outstanding vendor payments with detailed aging reports segmented by due dates — current, 1–30 days, 31–60 days, and beyond.",
    points: [
      "Track outstanding vendor payments by aging buckets",
      "Segment dues into current, 1-30, 31-60, and 60+ days",
      "Identify overdue payments quickly for action",
      "Prioritise payments to avoid penalties and delays",
      "Maintain strong vendor relationships with timely settlements",
    ],
  },
];

export default function PurchaseManagement() {
  return (
    <>
      {/* <MetaComponent meta={metadata} /> */}
      <div className=" ">
        <Header4 />
        <div id="wrapper" className="wrap">
          <PurchaseHero
            badge="Purchase Management"
            titleLine1="Streamline Procurement with"
            titleLine2="Intelligent Purchase Management"
            subtitle="Procurement without visibility is expensive. The Eazy CRM connects your vendors, purchase orders, goods receipts, and payments in one unified flow."
            stats={PURCHASE_HERO_STATS}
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
            features={PURCHASE_FEATURES}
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
                Goods Receipt &{" "}
                <span className="vertical-feature-slide-highlight-quote">
                  &nbsp;Three-Way Matching&nbsp;
                </span>
                <br />
                Accuracy Before{" "}
                <span className="vertical-feature-slide-highlight-brand">
                  Payment
                </span>
              </>
            }
            headerParagraph="Procurement doesn't end with a purchase order — it ends with verified delivery and accurate payment. The Eazy CRM ensures that every item received is tracked, validated, and matched against the original order before any payment is processed. With automated GRNs and built-in three-way matching, you eliminate discrepancies, prevent overpayments, and maintain complete control over procurement accuracy."
            showDescription={true}
            showBullets={true}
            showCta={false}
            showProgressDots={true}
          />

          <VendorPurchaseManagement
            features={VENDOR_FEATURES}
            showHeader={true}
            eyebrow="Vendor Bills, Payments & Ledgers"
            title="Complete Financial Control"
            subtitle="Procurement doesn't end with receiving goods — it ends when every invoice is verified, every payment is tracked, and every vendor account is reconciled."
          />
           
        </div>
        <Footer1 />
      </div>
    </>
  );
}
