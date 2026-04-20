import Header4 from "@/components/headers/Header4";

import Footer1 from "@/components/footers/Footer1";
import MetaComponent from "@/components/common/MetaComponent";
import RevenueFlow from "@/components/innerpages/features/Revenueflow";
import CpqSectionSeven from "@/components/innerpages/features/CpqSectionSeven";
import ZunoAiFeaturesAnimi from "@/components/innerpages/features/ZunoAiFeaturesAnimi";
import CapabilitiesSection from "@/components/innerpages/features/Capabilitiessection";
import FeatureSection from "@/components/innerpages/features/FeatureSection";
import WhyChooseSection from "@/components/innerpages/features/Whychoosesection";
import VideoComponent from "@/components/homes/home-6/VideoComponent";
import ZunoCta from "@/components/innerpages/features/ZunoCta";
import ZunoCta1 from "@/components/innerpages/features/ZunoCta1";
import ZunoIntigrationsBanner from "@/components/innerpages/features/ZunoIntigrationsBanner";
import ZunoAiFeatureBanner1 from "@/components/innerpages/features/ZunoAiFeatureBanner1";
import ZunoAiBanner2 from "@/components/innerpages/features/ZunoAiBanner2";
import ZunoSlideFeatureAi1 from "@/components/innerpages/features/ZunoSlideFeatureAi1";
import FeatureTabsScroll from "@/components/global/FeatureTabsScroll";
import ZunoCta2 from "@/components/innerpages/features/ZunoCta2";
import InventoryManagementSec1 from "@/components/innerpages/features/InventoryManagementSec1";
import InventoryBanner1 from "@/components/innerpages/features/InventoryBanner1";
import InventoryFeatures2 from "@/components/innerpages/features/InventoryFeatures2";
import InventoryFeatureSlide from "@/components/innerpages/features/InventoryFeatureSlide";
import Inventorycta1 from "@/components/innerpages/features/Inventorycta1";
 import ZunoFeaturesPrivacy from "@/components/ReusableComponents/ZunoFeaturesPrivacy";
import ZunoAiFeature2 from "@/components/ReusableComponents/ZunoAiFeatures2";
import VerticalFeatureSlide from "@/components/ReusableComponents/VerticalFeatureSlides";
import InventoryManagementFeature3 from "@/components/ReusableComponents/InventoryManagementFeature3";
import InventoryHero1 from "@/components/ReusableComponents/InventoryHero1";
import Banner1 from "@/components/ReusableComponents/Banner1";

const metadata = {
  title: "AI CRM Software India — Zuno AI Agents | The Eazy CRM",
  description:
    " Meet Zuno AI — 15+ specialised AI agents for sales, customer success, finance, and operations. Built into The Eazy CRM. No third-party AI tools needed.",
};

export const data2 = [
  {
    id: 1,
    titleHighlight: "Multi-Warehouse Management",
    heading: "Complete Visibility Across Every Location",
    description:
      "Manage inventory across multiple warehouses, godowns, or locations with complete visibility. Track stock levels per location in real time and transfer inventory seamlessly between warehouses. This ensures accurate stock distribution, reduces fulfilment delays, and helps businesses scale operations efficiently while maintaining centralized control over all inventory.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Multi-Warehouse Management Illustration",
    reverse: false,
  },
  {
    id: 2,
    titleHighlight: "Real-Time Stock Tracking",
    heading: "Always Know What's in Stock",
    description:
      "Monitor stock levels dynamically with real-time updates for opening stock, purchases, sales, and current inventory value. Every transaction instantly reflects in the system, giving your team accurate, up-to-date data. This eliminates guesswork, prevents stock discrepancies, and ensures better decision-making across sales, procurement, and operations.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Real-Time Stock Tracking Illustration",
    reverse: true,
  },
  {
    id: 3,
    titleHighlight: "Stock Adjustments",
    heading: "Keep Inventory Accurate, Always",
    description:
      "Easily increase or decrease stock levels with proper documentation, including reasons, notes, and batch selection. Whether correcting discrepancies, handling damages, or updating physical counts, stock adjustments ensure inventory accuracy. This feature maintains accountability and provides clear records for audits and operational transparency.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Stock Adjustments Illustration",
    reverse: false,
  },
  {
    id: 4,
    titleHighlight: "Stock History",
    heading: "Full Audit Trail, Zero Blind Spots",
    description:
      "Maintain a complete audit trail of every stock movement, including purchases, sales, transfers, and adjustments. View before-and-after quantities along with timestamps and user actions. This detailed history ensures traceability, supports compliance, and helps identify issues quickly, improving overall inventory control and accountability.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Stock History Illustration",
    reverse: true,
  },
  {
    id: 5,
    titleHighlight: "Stock Valuation",
    heading: "Know Your Inventory's True Worth",
    description:
      "Automatically calculate inventory value using weighted average cost across all products and transactions. This ensures accurate financial reporting and better margin analysis. With real-time valuation, businesses can monitor inventory worth, optimize pricing strategies, and maintain alignment between inventory and accounting systems.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Stock Valuation Illustration",
    reverse: false,
  },
  {
    id: 6,
    titleHighlight: "Dead Stock Detection",
    heading: "Turn Idle Inventory into Opportunity",
    description:
      "Identify slow-moving or non-moving inventory that ties up capital and storage space. The system highlights products with low turnover, helping businesses take corrective actions such as discounts, promotions, or liquidation. This improves cash flow, reduces holding costs, and ensures more efficient inventory management.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Dead Stock Detection Illustration",
    reverse: true,
  },
];

export const batchTabs = [
  {
    label: "Batch Lifecycle",
    title: "Batch Lifecycle Tracking",
    desc: "Track every batch from creation to final sale with complete visibility. Manage batch creation, stock adjustments, sales, expiry, and recalls — all with a detailed history. This ensures full traceability, helping businesses maintain compliance, improve accountability, and manage batch-level inventory with precision.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    features: [
      {
        title: "End-to-End Visibility",
        desc: "Track every batch from creation through adjustments, sales, and expiry.",
      },
      {
        title: "Detailed History",
        desc: "Maintain a complete log of all batch-level activity for compliance.",
      },
      {
        title: "Recall Management",
        desc: "Quickly identify and act on batches requiring recall.",
      },
      {
        title: "Full Traceability",
        desc: "Ensure accountability at every stage of the batch lifecycle.",
      },
    ],
  },
  {
    label: "FEFO Enforcement",
    title: "FEFO Enforcement",
    desc: "Ensure that the earliest expiring stock is always sold first with built-in FEFO validation. The system automatically checks batch expiry during every sales transaction, preventing incorrect stock usage. This reduces wastage, ensures compliance, and protects your business from selling expired or near-expiry products.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    features: [
      {
        title: "Automatic Expiry Validation",
        desc: "Check batch expiry at every sales transaction automatically.",
      },
      {
        title: "Reduced Wastage",
        desc: "Always move the earliest expiring stock first to minimize losses.",
      },
      {
        title: "Compliance Assurance",
        desc: "Meet regulatory requirements with enforced FEFO rules.",
      },
      {
        title: "Incorrect Usage Prevention",
        desc: "Block stock usage that violates first-expired-first-out logic.",
      },
    ],
  },
  {
    label: "Expiry Management",
    title: "Batch Expiry Management",
    desc: "Monitor expiry dates for every batch with automated alerts for near-expiry and expired stock. The system can quarantine expired items to prevent accidental sales. This helps businesses maintain product quality, reduce losses, and stay compliant with industry regulations.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    features: [
      {
        title: "Automated Expiry Alerts",
        desc: "Receive timely notifications for near-expiry and expired batches.",
      },
      {
        title: "Expired Stock Quarantine",
        desc: "Automatically isolate expired items to prevent accidental sales.",
      },
      {
        title: "Product Quality Control",
        desc: "Maintain high quality standards with proactive expiry monitoring.",
      },
      {
        title: "Regulatory Compliance",
        desc: "Stay compliant with industry standards through automated controls.",
      },
    ],
  },
  {
    label: "Recall Management",
    title: "Batch Recall Management",
    desc: "Quickly recall defective or affected batches by identifying all related transactions and customers. Notify impacted customers and take corrective action efficiently. This feature ensures faster response during quality issues, protects brand reputation, and helps meet compliance requirements.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    features: [
      {
        title: "Transaction Traceability",
        desc: "Identify all transactions linked to a recalled batch instantly.",
      },
      {
        title: "Customer Notifications",
        desc: "Alert impacted customers quickly and efficiently.",
      },
      {
        title: "Brand Protection",
        desc: "Respond to quality issues faster to protect your reputation.",
      },
      {
        title: "Compliance Ready",
        desc: "Meet recall compliance requirements with structured workflows.",
      },
    ],
  },
  {
    label: "Near-Expiry Discounts",
    title: "Near-Expiry Discount Rules",
    desc: "Automatically apply tiered discounts to products nearing expiry based on predefined rules. This helps clear inventory before it expires, improves cash flow, and reduces wastage. Businesses can optimize pricing strategies while maintaining control over margins and stock movement.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    features: [
      {
        title: "Tiered Discount Automation",
        desc: "Apply predefined discount tiers to near-expiry stock automatically.",
      },
      {
        title: "Improved Cash Flow",
        desc: "Clear inventory before expiry to recover value efficiently.",
      },
      {
        title: "Wastage Reduction",
        desc: "Minimize losses by moving near-expiry products proactively.",
      },
      {
        title: "Margin Control",
        desc: "Optimize pricing while keeping margin impact in check.",
      },
    ],
  },
  {
    label: "Batch Cost Tracking",
    title: "Batch Cost Tracking",
    desc: "Track cost and margins at the batch level for better financial visibility. Analyze profitability based on batch-specific purchase prices and sales performance. This helps businesses make informed pricing decisions and improve overall inventory profitability.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    features: [
      {
        title: "Batch-Level Costing",
        desc: "Track purchase costs individually per batch for precise analysis.",
      },
      {
        title: "Profitability Analysis",
        desc: "Compare batch costs against sales to measure margin per batch.",
      },
      {
        title: "Informed Pricing",
        desc: "Use batch cost data to set accurate and competitive prices.",
      },
      {
        title: "Financial Visibility",
        desc: "Gain granular insight into inventory value at the batch level.",
      },
    ],
  },
  {
    label: "Serialisation",
    title: "Serialisation",
    desc: "Track individual items using unique serial numbers with status management. Monitor each unit's lifecycle from purchase to sale or return. This is essential for high-value or regulated products, ensuring traceability, warranty tracking, and better inventory control at the unit level.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    features: [
      {
        title: "Unique Serial Tracking",
        desc: "Assign and track serial numbers for every individual unit.",
      },
      {
        title: "Unit Lifecycle Management",
        desc: "Monitor each item from purchase through sale or return.",
      },
      {
        title: "Warranty Tracking",
        desc: "Manage warranty periods and claims at the unit level.",
      },
      {
        title: "Regulated Product Control",
        desc: "Meet traceability requirements for high-value or regulated items.",
      },
    ],
  },
];
export const barcodeSlides = [
  {
    title: "Barcode Generation — Industry-Standard Codes for Every Product",
    description:
      "Generate industry-standard barcodes such as CODE128, EAN13, EAN8, UPC, and ITF14 for all your products. This ensures compatibility across systems and simplifies product identification. With automated barcode creation, businesses can standardize inventory tracking and improve operational efficiency.",
    desc: [
      "Multiple barcode formats — Generate CODE128, EAN13, EAN8, UPC, and ITF14 for universal compatibility",
      "Automated generation — Create barcodes instantly for products without manual effort",
      "Standardised identification — Ensure consistent product tracking across systems and processes",
      "Easy integration — Use barcodes seamlessly with scanners, POS, and inventory systems",
      "Improved efficiency — Speed up inventory handling, reduce errors, and streamline operations",
    ],
    img: "https://picsum.photos/1200/1200?random=1",
  },
  {
    title: "QR Code Generation — Embedded Data for Instant Access",
    description:
      "Create QR codes for products and batches with embedded data for quick access. QR codes store detailed information that can be scanned instantly, enabling faster identification, tracking, and verification. This enhances traceability and simplifies inventory handling across operations.",
    desc: [
      "Embedded data storage — Store product, batch, or tracking details within each QR code",
      "Instant scanning access — Retrieve information quickly using any QR scanner",
      "Enhanced traceability — Track products across batches and locations",
      "Flexible usage — Use QR codes for inventory, packaging, and verification",
      "Faster operations — Improve identification speed and reduce manual lookup time",
    ],
    img: "https://picsum.photos/1200/1200?random=2",
  },
  {
    title: "Bulk Barcode Generation — Complete Coverage at Scale",
    description:
      "Automatically generate barcodes for multiple products at once, especially for items without existing codes. This saves time and ensures complete coverage across your inventory. Businesses can quickly standardize product labelling without manual effort.",
    desc: [
      "Mass barcode creation — Generate barcodes for multiple products in one go",
      "Auto-assign codes — Assign unique barcodes to items without existing identifiers",
      "Time-saving process — Eliminate manual barcode creation for large inventories",
      "Standardised labelling — Ensure consistency across all product labels",
      "Scalable operations — Handle growing inventory needs efficiently",
    ],
    img: "https://picsum.photos/1200/1200?random=3",
  },
  {
    title: "Barcode Scanner Resolve — Instant Product Identification",
    description:
      "Scan any barcode or QR code to instantly identify the associated product or batch. This eliminates manual search, speeds up workflows, and ensures accurate data retrieval. It helps warehouse teams operate faster and with fewer errors.",
    desc: [
      "Instant product lookup — Identify products or batches by scanning codes",
      "Accurate data retrieval — Eliminate manual search and reduce errors",
      "Real-time results — Get immediate access to product information",
      "Workflow acceleration — Speed up warehouse and inventory operations",
      "Improved accuracy — Ensure correct product handling every time",
    ],
    img: "https://picsum.photos/1200/1200?random=4",
  },
  {
    title: "Scan Quick-Adjust — Real-Time Stock Corrections",
    description:
      "Adjust stock levels instantly by scanning items during inventory updates. This simplifies stock corrections and reduces manual entry errors. With quick adjustments, businesses can maintain accurate inventory records in real time.",
    desc: [
      "Instant stock updates — Adjust inventory levels directly through scanning",
      "Error reduction — Minimise manual entry mistakes during stock corrections",
      "Real-time accuracy — Keep inventory data updated instantly",
      "Simplified adjustments — Make quick corrections without complex processes",
      "Operational efficiency — Save time during stock updates and audits",
    ],
    img: "https://picsum.photos/1200/1200?random=5",
  },
  {
    title: "Scan Cycle Count — Accurate Physical Inventory Counts",
    description:
      "Perform physical inventory counts by scanning products directly into the system. Record actual stock levels quickly and compare them with system data to identify variances. This improves inventory accuracy and simplifies audit processes.",
    desc: [
      "Scan-based counting — Perform physical stock counts using barcode scanning",
      "Accurate inventory checks — Compare actual vs system stock easily",
      "Variance identification — Detect discrepancies quickly",
      "Faster audits — Simplify inventory audits with real-time data capture",
      "Improved stock control — Maintain accurate and reliable inventory records",
    ],
    img: "https://picsum.photos/1200/1200?random=6",
  },
];

export const inventoryFeature3Data = {
  badge: "AI-Powered Inventory",
  heading: "AI Demand Forecasting & Smart Reorder",
  description:
    "Stay ahead of demand and never run out of stock with intelligent, data-driven inventory planning. The Eazy CRM leverages AI to analyse historical sales, consumption patterns, and trends to forecast demand and recommend optimal stock levels. With automated reorder reports, low stock alerts, and smart product classification, your team can make proactive purchasing decisions instead of reactive ones. Combined with seamless stock transfers and accurate cycle counts, this ensures the right products are always available at the right place and time — reducing stockouts, overstocking, and working capital inefficiencies.",
  features: [
    {
      title: "AI Inventory Forecast",
      desc: "Leverage Zuno AI to predict future demand based on historical sales, seasonal trends, and product performance. The system generates accurate stock recommendations, helping you plan purchases proactively. This reduces inventory risks, improves availability, and ensures your business operates efficiently with data-driven decisions.",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
      points: [
        "AI-driven demand prediction from historical sales data and seasonal trends.",
        "Accurate stock level recommendations to support proactive purchase planning.",
        "Data-driven insights that reduce inventory risks and improve availability.",
      ],
    },
    {
      title: "Reorder Report",
      desc: "Get a clear view of products that have fallen below their reorder levels with suggested order quantities. The system automatically calculates what to reorder and when, ensuring you never run out of critical stock. This simplifies procurement planning and improves supply chain efficiency.",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
      points: [
        "Instant visibility into below-threshold stock items with auto-calculated reorder quantities.",
        "Timely reorder triggers to prevent stockouts and ensure supply continuity.",
        "Simplified procurement planning with prioritised reorder lists by criticality.",
      ],
    },
    {
      title: "ABC Analysis",
      desc: "Classify products into A, B, and C categories based on their revenue contribution and importance. Focus your attention on high-value items while optimizing lower-priority inventory. This helps businesses allocate resources effectively and maximize profitability through smarter inventory prioritization.",
      img: "https://images.unsplash.com/photo-1543286386-713bdd548da4",
      points: [
        "Automatic classification of products into A, B, C tiers based on revenue contribution.",
        "Focused resource allocation on high-value items for improved profitability.",
        "Reduced waste on low-priority stock with smarter inventory prioritization.",
      ],
    },
    {
      title: "Low Stock Alerts",
      desc: "Receive automated notifications when inventory levels drop below predefined thresholds. This ensures your team can take immediate action before stockouts occur. With timely alerts, businesses can maintain continuity in operations and avoid lost sales opportunities.",
      img: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3",
      points: [
        "Automated alerts when stock falls below custom thresholds per product or category.",
        "Immediate team notifications enabling fast response before stockouts impact operations.",
        "Alert history log for audit, reporting, and continuous operational continuity.",
      ],
    },
    {
      title: "Inter-Warehouse Transfers",
      desc: "Transfer stock seamlessly between warehouses with approval workflows and partial receiving options. This helps balance inventory across locations and ensures optimal stock availability. Businesses can reduce shortages and improve fulfillment efficiency across multiple locations.",
      img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d",
      points: [
        "Seamless stock transfers between warehouses with approval workflows and partial receiving.",
        "Balanced inventory distribution across locations to reduce regional shortages.",
        "Full transfer visibility and tracking at every step for improved fulfillment efficiency.",
      ],
    },
    {
      title: "Cycle Count / Physical Inventory",
      desc: "Perform full or partial stock counts regularly to maintain inventory accuracy. Compare physical counts with system records and identify variances instantly. This helps businesses maintain reliable data, improve audit readiness, and reduce discrepancies in inventory management.",
      img: "https://images.unsplash.com/photo-1553413077-190dd305871c",
      points: [
        "Full or partial cycle count support with real-time comparison against system records.",
        "Instant variance identification and reporting for improved inventory accuracy.",
        "Audit-ready records that reduce discrepancies and support compliance reviews.",
      ],
    },
  ],
};

const bannerData1 = [
  {
    eyebrow: "Inventory Management",
    headingPlain: "Smarter Inventory,",
    headingAccent: "Zero Guesswork.",
    subtext:
      "Take full control of your stock with real-time tracking, AI forecasting, and multi-warehouse visibility — all in one place.",
    features: [
      {
        icon: "inventory_2",
        title: "Real-Time Tracking",
        description: "Monitor stock levels across all warehouses instantly.",
      },
      {
        icon: "auto_graph",
        title: "AI Forecasting",
        description: "Predict demand and automate reorder decisions.",
      },
      {
        icon: "warehouse",
        title: "Multi-Warehouse",
        description: "Manage and transfer stock across locations seamlessly.",
      },
      {
        icon: "verified",
        title: "Audit Ready",
        description: "Full stock history and compliance tracking built in.",
      },
    ],
    image: {
      src: "/assets/images/common/privacy-partner-second-img.avif",
      alt: "Inventory Management Dashboard",
    },
    badge: {
      icon: "trending_up",
      label: "Stock Accuracy",
      value: "99.8% Accurate",
    },
    trustText: "Trusted by 500+ businesses",
  },
];

export default function InventoryManagement() {
  return (
    <>
      <MetaComponent meta={metadata} />
      {/* <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready"> */}

      <Header4 />
      <div>
  <InventoryHero1
          slides={[
            {
              titlePrefix: "Unlimited email design.",
              titleHighlight: "One low-priced",
              titleSuffix: "monthly rate.",
              description:
                "With eazy-crm, you can get unlimited design requests, and revisions for 70% less than the cost of a full-time designer.",
              buttonText: "See our plans",
              spotsText: "4 SPOTS STILL AVAILABLE",
            },
            {
              titlePrefix: "Scale your revenue.",
              titleHighlight: "AI-Powered",
              titleSuffix: "sales engine.",
              description:
                "Automate your lead generation and follow-ups with our proprietary Zuno AI. Stop wasting time on manual entry.",
              buttonText: "Start Growth",
              spotsText: "ONLY 2 DEMOS LEFT TODAY",
            },
            {
              titlePrefix: "Collaborate seamlessly.",
              titleHighlight: "Unified",
              titleSuffix: "team workflow.",
              description:
                "Keep your entire sales, marketing, and support teams aligned on a single source of truth. One platform, infinite possibilities.",
              buttonText: "Join the Team",
              spotsText: "TRUSTED BY 500+ TEAMS",
            },
          ]}
          logos={[
            {
              name: "Articulate",
              src: "https://cdn.worldvectorlogo.com/logos/articulate.svg",
            },
            {
              name: "Mailchimp",
              src: "https://cdn.worldvectorlogo.com/logos/mailchimp-freddie-icon.svg",
            },
            {
              name: "Microsoft",
              src: "https://cdn.worldvectorlogo.com/logos/microsoft-5.svg",
            },
            {
              name: "Uber",
              src: "https://cdn.worldvectorlogo.com/logos/uber-15.svg",
            },
            {
              name: "Google",
              src: "https://cdn.worldvectorlogo.com/logos/google-2015.svg",
            },
            {
              name: "Apple",
              src: "https://cdn.worldvectorlogo.com/logos/apple-11.svg",
            },
            {
              name: "Amazon",
              src: "https://cdn.worldvectorlogo.com/logos/amazon-icon.svg",
            },
            {
              name: "Meta",
              src: "https://cdn.worldvectorlogo.com/logos/meta-7.svg",
            },
            {
              name: "Salesforce",
              src: "https://cdn.worldvectorlogo.com/logos/salesforce-2.svg",
            },
            {
              name: "Slack",
              src: "https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg",
            },
            {
              name: "Zoom",
              src: "https://cdn.worldvectorlogo.com/logos/zoom-communications-logo.svg",
            },
          ]}
        />
        <ZunoFeaturesPrivacy layout="alternate" agents={data2} />

        <ZunoAiFeature2
          titleHighlight="Batch Tracking"
          titleRest="& Expiry Management — FEFO Enforced"
          description="For pharma, food, chemicals, and any batch-sensitive business..."
          tabs={batchTabs}
        />

        <VerticalFeatureSlide
          slides={barcodeSlides}
          layout="image-left"
          headerTitle={
            <>
              Barcodes &{" "}
              <span className="twm-highlight-quote">Smart Scanning</span>
            </>
          }
          headerDesc="Simplify inventory operations..."
        />

        <InventoryManagementFeature3
          features={inventoryFeature3Data.features}
          badge={inventoryFeature3Data.badge}
          heading={inventoryFeature3Data.heading}
          description={inventoryFeature3Data.description}
        />

        {/* <Banner1
        eyebrow={bannerData1[0].eyebrow}
        headingPlain={bannerData1[0].headingPlain}
        headingAccent={bannerData1[0].headingAccent}
        subtext={bannerData1[0].subtext}
        features={bannerData1[0].features}
        image={bannerData1[0].image}
        badge={bannerData1[0].badge}
        trustText={bannerData1[0].trustText}
      /> */}

        {/* <InventoryManagementSec1 /> */}
        {/* <InventoryFeatures2 /> */}
        {/* <InventoryFeatureSlide /> */}
        {/* <InventoryManagementFeature3 /> */}
        {/* <VideoComponent />
        <Inventorycta1 /> */}

        {/* <InventoryBanner1 /> */}

        {/* <ZunoCta /> */}
        {/* <ZunoCta1 /> */}
        {/* <WhyChooseSection />
        <RevenueFlow />
        <FeatureSection /> */}
        {/* <CpqSectionSeven /> */}
        {/* <ZunoAiFeaturesAnimi />  */}
        {/* </div> */}
        <Footer1 />
      </div>
    </>
  );
}
