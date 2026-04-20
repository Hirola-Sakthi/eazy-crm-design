import MetaComponent from "@/components/common/MetaComponent";
import Footer1 from "@/components/footers/Footer1";
import Header4 from "@/components/headers/Header4";
 import SalesBillingHero from "@/components/innerpages/features/SalesBillingHero";
import Brands from "@/components/ReusableComponents/Brands";
import CollaborativePower from "@/components/ReusableComponents/Collaborativepower";
import Cta2 from "@/components/ReusableComponents/Cta2";
import Faq1 from "@/components/ReusableComponents/Faq1";
import FeatureSlides from "@/components/ReusableComponents/FeatureSlides";
import PaidFaster from "@/components/ReusableComponents/Paidfaster";
import VideoComponent from "@/components/ReusableComponents/VideoComponent";
import {
  Receipt,
  BookOpen,
  CreditCard,
  Percent,
  LayoutTemplate,
  BarChart3,
} from "lucide-react";

/* ─────────────────────────────────────────────────
   CollaborativePower data
──────────────────────────────────────────────────*/
const invoiceSections = [
  {
    id: 1,
    tag: "Most Used",
    title: "GST Sales Invoices",
    description:
      "Generate fully GST-compliant sales invoices directly from your CRM with complete accuracy and zero manual effort. Every invoice includes itemised line entries, automatic tax calculations, and built-in compliance checks aligned with Indian GST regulations.",
    capabilities: [
      {
        number: 1,
        title: "Line Items with HSN / SAC Codes",
        detail:
          "Automatically assign HSN or SAC codes to every product or service line item. This ensures proper classification, accurate tax calculation, and full compliance with GST filing requirements.",
      },
      {
        number: 2,
        title: "CGST, SGST & IGST Auto-Split",
        detail:
          "Taxes are calculated and split automatically based on transaction type (intra-state or inter-state). This eliminates manual calculations and ensures every invoice follows GST rules precisely.",
      },
      {
        number: 3,
        title: "TCS / TDS Deduction Support",
        detail:
          "Handle Tax Collected at Source (TCS) and Tax Deducted at Source (TDS) directly within invoices. The system applies deductions accurately, helping you stay compliant without additional calculations.",
      },
      {
        number: 4,
        title: "GSTIN Validation on Save",
        detail:
          "Validate customer GSTINs in real time before finalising invoices. This reduces errors, prevents invalid filings, and ensures your invoices are always audit-ready.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 2,
    tag: "Exempt Goods",
    title: "Bill of Supply",
    description:
      "Generate compliant Bills of Supply for exempt or nil-rated goods and services without including GST tax components. The Eazy CRM simplifies non-taxable billing by automatically excluding tax fields while ensuring proper documentation as per Indian GST regulations.",
    capabilities: [
      {
        number: 1,
        title: "GST-Exempt Billing Made Simple",
        detail:
          "Automatically generate bills without CGST, SGST, or IGST fields for exempt or nil-rated transactions. This ensures correct compliance while eliminating manual adjustments.",
      },
      {
        number: 2,
        title: "Accurate Documentation for Compliance",
        detail:
          "Maintain proper records for GST-exempt sales with structured formats aligned to regulatory requirements. This helps during audits and financial reporting.",
      },
      {
        number: 3,
        title: "Seamless Workflow Integration",
        detail:
          "Create Bills of Supply directly within your CRM without switching tools. Keep all billing data centralised and consistent across your operations.",
      },
      {
        number: 4,
        title: "Audit-Ready Records",
        detail:
          "Ensure every document is formatted and stored correctly for easy retrieval during audits. Reduce compliance risks and improve financial transparency.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 3,
    tag: "International",
    title: "Export Invoices",
    description:
      "Create professional export invoices for international customers with built-in multi-currency support and automatic currency conversion. Handle cross-border billing effortlessly and expand your business globally without operational complexity.",
    capabilities: [
      {
        number: 1,
        title: "Multi-Currency Invoicing",
        detail:
          "Generate invoices in any global currency with real-time conversion support. This ensures accurate billing for international clients while keeping INR as your base currency.",
      },
      {
        number: 2,
        title: "Automatic Currency Conversion",
        detail:
          "Exchange rates are applied automatically, reducing manual calculations and ensuring consistency in financial reporting across all global transactions.",
      },
      {
        number: 3,
        title: "Export Compliance Ready",
        detail:
          "Create invoices aligned with export regulations, including required fields and documentation. This ensures smooth processing and avoids compliance issues in international trade.",
      },
      {
        number: 4,
        title: "Seamless Global Billing Workflow",
        detail:
          "Manage international customers, invoices, and payments within one unified system. This eliminates tool-switching and keeps all global transaction data centralised.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 4,
    tag: "Zero-Rated",
    title: "SEZ Invoices",
    description:
      "Generate zero-rated SEZ invoices with complete compliance for transactions involving Special Economic Zone customers. Simplify complex SEZ billing scenarios and create accurate, audit-ready invoices without manual intervention.",
    capabilities: [
      {
        number: 1,
        title: "Zero-Rated GST Handling",
        detail:
          "Automatically generate invoices with zero GST for SEZ transactions while maintaining proper classification. This ensures full compliance without manual tax adjustments.",
      },
      {
        number: 2,
        title: "SEZ Compliance Documentation",
        detail:
          "Include all required fields and notes specific to SEZ transactions, ensuring your invoices meet regulatory standards and avoid compliance issues.",
      },
      {
        number: 3,
        title: "Automatic Tax Exemptions",
        detail:
          "The system intelligently applies tax exemptions based on SEZ customer classification, reducing errors and simplifying invoice creation.",
      },
      {
        number: 4,
        title: "Accurate & Audit-Ready Records",
        detail:
          "Maintain clean, structured invoice records that are ready for audits and reporting. This improves transparency and reduces compliance risks.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 5,
    tag: "Pre-Sale",
    title: "Proforma Invoices",
    description:
      "Create professional proforma invoices as pre-sale estimates or quotations for your customers. Streamline your sales-to-billing workflow while maintaining consistency, accuracy, and speed across every transaction.",
    capabilities: [
      {
        number: 1,
        title: "Pre-Sale Estimates & Quotations",
        detail:
          "Generate proforma invoices with detailed line items, pricing, and terms before finalising a sale. This helps customers review and approve costs in advance.",
      },
      {
        number: 2,
        title: "One-Click Invoice Conversion",
        detail:
          "Convert approved proforma invoices into final GST-compliant invoices instantly. This eliminates duplicate data entry and speeds up billing.",
      },
      {
        number: 3,
        title: "Consistent Document Structure",
        detail:
          "Maintain uniform formatting, pricing, and terms across both proforma and final invoices, ensuring professional and error-free documentation.",
      },
      {
        number: 4,
        title: "Seamless Sales-to-Billing Flow",
        detail:
          "Link proforma invoices directly to deals and customers in your CRM. This ensures a smooth transition from quotation to revenue without switching systems.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 6,
    tag: "Dispatch Docs",
    title: "Delivery Challans",
    description:
      "Generate delivery challans for goods dispatched without immediate invoicing, ensuring accurate documentation and compliance. Ideal for partial deliveries, job work, or approval-based dispatches where billing happens later.",
    capabilities: [
      {
        number: 1,
        title: "Dispatch Without Immediate Invoicing",
        detail:
          "Easily create challans for shipments where billing is deferred, ensuring smooth operations without disrupting accounting workflows.",
      },
      {
        number: 2,
        title: "Track Partial Deliveries & Transfers",
        detail:
          "Monitor goods movement across multiple deliveries or locations, maintaining clarity on pending quantities and fulfilment status.",
      },
      {
        number: 3,
        title: "Audit-Ready Logistics Documentation",
        detail:
          "Keep every dispatch properly recorded with structured documentation, ensuring compliance and easy verification during audits.",
      },
      {
        number: 4,
        title: "Convert Challans to Invoices",
        detail:
          "Seamlessly convert delivery challans into GST-compliant invoices once the transaction is finalized, eliminating duplicate data entry.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
  {
    id: 7,
    tag: "IRP Integrated",
    title: "e-Invoicing",
    description:
      "Automatically generate GST-compliant e-invoices through direct IRP integration and manage Invoice Reference Numbers (IRN) with ease. Eliminate manual uploads and ensure every invoice is validated in real time.",
    capabilities: [
      {
        number: 1,
        title: "Instant IRN Generation via IRP",
        detail:
          "Automatically submit invoices to the Invoice Registration Portal and receive IRN and QR code in real time without manual intervention.",
      },
      {
        number: 2,
        title: "Full GST Compliance Assurance",
        detail:
          "Meet all government e-invoicing requirements with validated data, reducing errors and avoiding penalties during audits.",
      },
      {
        number: 3,
        title: "Real-Time Data Synchronisation",
        detail:
          "Keep your CRM, accounting, and GST records perfectly aligned with real-time invoice validation and updates.",
      },
      {
        number: 4,
        title: "Audit & Reporting Simplified",
        detail:
          "Maintain a complete trail of IRN, acknowledgements, and invoice data for quick access during audits and compliance checks.",
      },
    ],
    imgSrc:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800",
  },
];

/* ─────────────────────────────────────────────────
   FeatureSlides data
──────────────────────────────────────────────────*/
const featureSlides = [
  {
    title: "Quotations",
    lead: "Create professional quotations with flexible pricing, discounts, and built-in approval workflows to ensure accuracy and control. Easily convert approved quotes into sales orders or invoices, enabling a seamless transition from sales to billing while reducing turnaround time and manual effort.",
    bullets: [
      "Configurable pricing and discount management",
      "Professional quote generation with templates",
      "Approval workflows for pricing control",
      "One-click conversion to sales orders or invoices",
      "Real-time quote tracking and status updates",
      "Reduced manual effort and faster deal closure",
    ],
    img: "https://picsum.photos/1200/1200?random=1",
  },
  {
    title: "Sales Orders",
    lead: "Manage the complete sales order lifecycle from creation to delivery with clear status tracking and operational visibility. Align sales, inventory, and finance teams through structured workflows, ensuring accurate fulfilment, timely delivery, and improved customer satisfaction.",
    bullets: [
      "End-to-end sales order lifecycle management",
      "Status tracking: draft, approved, fulfilled, delivered",
      "Seamless coordination between sales, ops, and finance",
      "Real-time visibility into order progress",
      "Improved fulfilment accuracy and delivery timelines",
      "Better customer experience through structured workflows",
    ],
    img: "https://picsum.photos/1200/1200?random=2",
  },
  {
    title: "Convert to Invoice",
    lead: "Instantly convert quotations, proforma invoices, or sales orders into final invoices with a single click. Eliminate duplicate data entry, maintain consistency across documents, and accelerate your billing cycle while reducing errors and improving operational efficiency.",
    bullets: [
      "One-click conversion from quote, proforma, or sales order",
      "Automatic data mapping across documents",
      "Eliminates repetitive manual entry",
      "Ensures accuracy and consistency in billing",
      "Faster invoice generation and billing cycles",
      "Reduces errors and improves efficiency",
    ],
    img: "https://picsum.photos/1200/1200?random=3",
  },
  {
    title: "Sales Returns",
    lead: "Process product returns seamlessly with automatic updates to inventory and financial records. Ensure returned items are accurately reflected in stock and accounting, helping maintain data integrity while simplifying return handling and improving operational efficiency.",
    bullets: [
      "Easy processing of product returns",
      "Automatic stock adjustments on return",
      "Financial updates linked to return transactions",
      "Accurate inventory and accounting records",
      "Simplified return management workflow",
      "Improved operational control and visibility",
    ],
    img: "https://picsum.photos/1200/1200?random=4",
  },
  {
    title: "Credit Notes",
    lead: "Easily issue credit notes against invoices for returns, discounts, or billing corrections. Automatically adjust customer balances and keep financial records accurate, ensuring transparency and smooth handling of post-sale adjustments without manual reconciliation.",
    bullets: [
      "Create credit notes linked to invoices",
      "Support returns, discounts, and corrections",
      "Auto-adjust customer balances",
      "Maintain accurate financial records",
      "Simplify post-sale adjustments",
      "Improve transparency and audit readiness",
    ],
    img: "https://picsum.photos/1200/1200?random=5",
  },
  {
    title: "Recurring Invoices",
    lead: "Automate invoice generation for subscription-based or repeat billing cycles on a weekly, monthly, or yearly basis. Ensure timely invoicing, reduce manual effort, and maintain consistent cash flow while improving overall billing efficiency.",
    bullets: [
      "Automated recurring invoice generation",
      "Flexible billing cycles: weekly, monthly, yearly",
      "Ideal for subscriptions and repeat customers",
      "Reduces manual effort and errors",
      "Ensures timely and consistent invoicing",
      "Improves cash flow predictability",
    ],
    img: "https://picsum.photos/1200/1200?random=6",
  },
];

/* ─────────────────────────────────────────────────
   PaidFaster data
──────────────────────────────────────────────────*/
const paidFasterImages = [
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200",
  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200",
  "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1200",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
];

const paidFasterFeatures = [
  {
    icon: Receipt,
    badge: "Payments",
    title: "Invoice Payments",
    desc: "Record full or partial payments against invoices with complete tracking of payment methods and transaction details. Maintain accurate payment history, streamline reconciliation, and give your finance team clear visibility into collections and outstanding balances.",
    feats: [
      "Record full and partial invoice payments",
      "Track multiple payment methods and transactions",
      "Maintain complete payment history per invoice",
      "Simplify reconciliation and financial tracking",
      "Monitor outstanding balances in real time",
      "Improve collections visibility and cash flow control",
    ],
    floatLabel: "100% reconciled",
    floatSub: "Every payment tracked",
  },
  {
    icon: BookOpen,
    badge: "Ledger",
    title: "Ledger Management",
    desc: "Maintain a complete ledger for each customer with real-time tracking of all credits and debits across transactions. Gain clear visibility into account balances and financial activity, ensuring better control, accurate reconciliation, and simplified accounting processes.",
    feats: [
      "Track all customer credits and debits in one place",
      "Real-time account balance visibility",
      "Complete transaction history per customer",
      "Simplifies reconciliation and financial tracking",
      "Improves accounting accuracy and control",
      "Enables better financial decision-making",
    ],
    floatLabel: "Live balances",
    floatSub: "Updated in real-time",
  },
  {
    icon: CreditCard,
    badge: "Credits",
    title: "Store Credit",
    desc: "Manage customer store credits that can be applied to future invoices, enabling flexible adjustments and faster billing. Improve customer satisfaction while maintaining accurate accounting records and clear visibility into available credit balances.",
    feats: [
      "Create and manage customer store credits",
      "Apply credits to future invoices easily",
      "Improve customer experience with flexible adjustments",
      "Maintain accurate credit tracking and balances",
      "Simplify refunds and adjustments",
      "Enhance customer retention and loyalty",
    ],
    floatLabel: "Churn reduced",
    floatSub: "Flexible credit policies",
  },
  {
    icon: Percent,
    badge: "Compliance",
    title: "TCS Management",
    desc: "Automatically calculate and track Tax Collected at Source (TCS) on applicable transactions as per regulatory requirements. Eliminate manual calculations, ensure accurate reporting, and maintain compliance while keeping your financial records precise and audit-ready.",
    feats: [
      "Automatic TCS calculation on applicable invoices",
      "Real-time tracking of collected tax amounts",
      "Ensures compliance with regulatory requirements",
      "Eliminates manual calculation errors",
      "Maintains accurate financial and tax records",
      "Simplifies reporting and audit readiness",
    ],
    floatLabel: "100% compliant",
    floatSub: "Section 206C ready",
  },
  {
    icon: LayoutTemplate,
    badge: "Branding",
    title: "Invoice Templates",
    desc: "Customize invoice templates with your branding, logo, and layout preferences to create professional, consistent documents. Deliver a polished customer experience while ensuring every invoice remains compliant and aligned with your business identity.",
    feats: [
      "Customisable invoice design and layout",
      "Add logo, branding, and business details",
      "Create professional, client-ready invoices",
      "Maintain consistency across all documents",
      "Ensure compliance with invoicing standards",
      "Enhance brand visibility and customer experience",
    ],
    floatLabel: "On-brand always",
    floatSub: "Every client touchpoint",
  },
  {
    icon: BarChart3,
    badge: "Analytics",
    title: "Invoice Aging Dashboard",
    desc: "Track outstanding invoices with structured aging reports segmented into time buckets like current, 1–30, 31–60, 61–90, and 90+ days. Quickly identify overdue payments, prioritise collections, and improve cash flow visibility with actionable insights.",
    feats: [
      "Categorise receivables by aging buckets",
      "Identify overdue invoices instantly",
      "Prioritise collection efforts effectively",
      "Improve cash flow visibility and planning",
      "Monitor payment trends and delays",
      "Strengthen overall receivables management",
    ],
    floatLabel: "Risk identified early",
    floatSub: "Aging buckets live",
  },
];

/* ─────────────────────────────────────────────────
   FinanceFaq data
──────────────────────────────────────────────────*/
const financeFaqs = [
  {
    id: 1,
    question: "Does The Eazy CRM support e-invoicing as per Indian GST law?",
    answer:
      "Yes. The Eazy CRM integrates with IRP (Invoice Registration Portal) to generate IRNs and QR codes for e-invoices as required under GST rules for eligible businesses.",
  },
  {
    id: 2,
    question: "Can I create recurring invoices for subscription-based billing?",
    answer:
      "Yes. Set up recurring invoices on any schedule — weekly, monthly, quarterly, or yearly. The Eazy CRM auto-generates and sends invoices on the scheduled date.",
  },
  {
    id: 3,
    question: "Does The Eazy CRM support multi-currency invoicing?",
    answer:
      "Yes. The Eazy CRM supports multi-currency invoicing with automatic exchange rate conversion. INR is the primary currency with full support for USD, EUR, GBP, and other currencies.",
  },
  {
    id: 4,
    question: "Can I customise invoice templates with my company branding?",
    answer:
      "Yes. The Eazy CRM provides fully customisable invoice templates. Add your logo, brand colours, custom fields, payment terms, and footer notes.",
  },
  {
    id: 5,
    question: "How does The Eazy CRM handle sales returns and credit notes?",
    answer:
      "The Eazy CRM lets you raise credit notes against any invoice in a few clicks. Credit notes are linked back to the original invoice, update your receivables automatically, and remain fully GST-compliant.",
  },
];

/* ─────────────────────────────────────────────────
   Page
──────────────────────────────────────────────────*/
const metadata = {
  title:
    "Career || Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
};

export default function SellAndBilling() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <Header4 />

      <main className="main-content">
        <SalesBillingHero />

        <CollaborativePower
          sections={invoiceSections}
          ctaLabel="Learn More"
          capabilitiesHeading="Key Capabilities"
          layout="alternate"
          // we have two more layout that can be used as changing layout name to  (all-left)   and (all-right)
        />

        <FeatureSlides
          slides={featureSlides}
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

        <Faq1
          variant="split"
          eyebrow="Support"
          heading="Frequently Asked Questions"
          subtext="Everything you need to know. Can't find an answer? Reach out to our team."
          contactLabel="Contact us"
          contactHref="#contact"
          allowCollapse={false}
          faqs={financeFaqs}
        />
        {/* <Faq1
          variant="centered"
          heading="Frequently Asked Questions"
          titleHighlight="Frequently"
          subtext="Have questions? We've answered the most common ones."
          faqs={financeFaqs}
        /> */}

        <Brands title="Trusted by teams building better businesses" />

         <VideoComponent
            videoSrc="/assets/images/media/logo-video.mp4"
            posterImage="/assets/images/media/lexend_vid_home-6.jpg"
          />

          <Cta2
            title="Close Complex Deals Faster With CPQ"
            description="The Eazy CRM's CPQ module removes pricing bottlenecks from your sales process."
            primaryBtnText="Start Free Trial"
            primaryBtnLink="/"
            secondaryBtnText="See CPQ Demo"
            secondaryBtnLink="/"
          />
      </main>

      <Footer1 />
    </>
  );
}
