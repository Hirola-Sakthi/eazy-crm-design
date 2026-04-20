import Header4 from "@/components/headers/Header4";

import Footer1 from "@/components/footers/Footer1";
import CpqFaq from "@/components/homes/home-6/CpqFaq";
import MetaComponent from "@/components/common/MetaComponent";
import VideoComponent from "@/components/ReusableComponents/VideoComponent";
import Brands from "@/components/ReusableComponents/Brands";
import Cta2 from "@/components/ReusableComponents/Cta2";
import CPQConfigurationRules from "@/components/ReusableComponents/CPQConfigurationRules";
import ContentCardsScroll from "@/components/ReusableComponents/ContentCardsScroll";
import {
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle,
  FileText,
  Filter,
  HardHat,
  HeartPulse,
  Layers,
  LineChart,
  Paintbrush,
  Plane,
  Rocket,
  Settings,
  ShieldCheck,
  Smile,
  Sparkles,
  Users,
  Wand2,
  Zap,
} from "lucide-react";
import ConfigTemplateEngine from "@/components/ReusableComponents/ConfigTemplateEngine";
import ZunoAiFeature2 from "@/components/ReusableComponents/ZunoAiFeatures2";
import CpqQuoteWorkflow from "@/components/ReusableComponents/CpqQuoteWorkflow";
import CpqProductBundles from "@/components/ReusableComponents/CpqProductBundles";
import CpqProductCatalogue from "@/components/ReusableComponents/CpqProductCatalogue";
import CpqDealControls from "@/components/ReusableComponents/CpqDealControls";
import CommonBannerOne from "@/components/ReusableComponents/CommonBannerOne";
import bannerImage from "/assets/images/common/smarter-banner-main-img.webp";
import featureIcon1 from "/assets/images/common/smarter-banner-icon-1.png";
import featureIcon2 from "/assets/images/common/smarter-banner-icon-2.png";
import featureIcon3 from "/assets/images/common/smarter-banner-icon-3.png";
import PlayIcon from "/assets/images/common/smarter-banner-icon-4.png";


const metadata = {
  title: "CPQ Software India — Configure Price Quote | The Eazy CRM.",
  description:
    "Build quotes faster with The Eazy CRM's enterprise CPQ. Dynamic pricing, volume discounts, approval workflows, and guided selling — inside your CRM.",
};
const workflowsone = [
  {
    badgeText: "WHY OUR CPQ",
    titleHighlight: "Generate",
    titleText: "& Approve Quotes in Minutes",
    description:
      "Speed and accuracy are critical in closing deals. The Eazy CRM’s CPQ quote engine enables your sales team to generate professional, error-free quotes instantly while ensuring every pricing decision is governed by structured approval workflows. This eliminates delays, reduces risk, and keeps your sales process moving forward without friction.",
    featureHeader: "Quote Generation — Build Accurate Quotes Instantly",
    featureSubText:
      "Create complete, professional quotes in seconds using configured products, dynamic pricing, and applied discounts — all automatically calculated within the system.",
    reverse: false,
    features: [
      {
        id: 1,
        icon: Zap,
        title: "Instant Quote Creation",
        desc: "Generate fully detailed quotes with pricing and tax breakdowns in seconds.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
      },
      {
        id: 2,
        icon: Layers,
        title: "Auto Calculations",
        desc: "Apply pricing rules, discounts, and taxes automatically without manual effort.",
        image: "https://images.unsplash.com/photo-1556155092-490a1ba16284",
      },
      {
        id: 3,
        icon: BarChart3,
        title: "Error-Free Outputs",
        desc: "Eliminate spreadsheet errors and ensure every quote is accurate and consistent.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
      },
      {
        id: 4,
        icon: BarChart3,
        title: "Faster Turnaround",
        desc: "Reduce turnaround time and respond to customers quickly with ready-to-share quotes.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
      },
    ],
  },
  {
    featureHeader: "Quote Templates — Consistent, Branded Proposals",
    featureSubText:
      "Design and use customizable quote templates that reflect your brand identity, including logos, layouts, terms, and conditions. Standardize how quotes are presented across your organization while allowing flexibility for different products or customer segments.",
    reverse: true,
    features: [
      {
        id: 1,
        icon: Zap,
        title: "Customisable Templates",
        desc: "Design templates with logos, layouts, and terms tailored to your brand.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
      },
      {
        id: 2,
        icon: Layers,
        title: "Consistent Branding",
        desc: "Ensure every quote follows a professional and uniform format.",
        image: "https://images.unsplash.com/photo-1556155092-490a1ba16284",
      },
      {
        id: 3,
        icon: BarChart3,
        title: "Flexible Content Control",
        desc: "Adapt templates for different products, services, or customer segments.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
      },
      {
        id: 4,
        icon: BarChart3,
        title: "Professional Presentation",
        desc: "Deliver polished, client-ready proposals that build trust and credibility.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
      },
    ],
  },
];
const workflows = [
  {
    featureHeader: "Approval Workflows — Control High-Risk Pricing Decisions",
    featureSubText:
      "Set up rule-based approval chains that trigger automatically when certain conditions are met — such as high discount percentages, large deal values, or special pricing requests.",
    reverse: false,
    features: [
      {
        id: 1,
        icon: Zap,
        title: "Trigger-Based Approvals",
        desc: "Activate approvals for high discounts or large deal values.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
      },
      {
        id: 2,
        icon: Layers,
        title: "Margin Protection",
        desc: "Prevent unauthorized pricing changes that impact profitability.",
        image: "https://images.unsplash.com/photo-1556155092-490a1ba16284",
      },
      {
        id: 3,
        icon: BarChart3,
        title: "Controlled Flexibility",
        desc: "Allow sales teams to negotiate within defined boundaries.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
      },
      {
        id: 4,
        icon: BarChart3,
        title: "Faster Decision-Making",
        desc: "Automate approvals to avoid delays while maintaining control.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
      },
    ],
  },
  {
    featureHeader: "CPQ Settings — Centralized Configuration Control",
    featureSubText:
      "Manage all CPQ-related configurations from a single control panel. Define global rules for pricing, discount thresholds, approval conditions, and quote behavior across your organization.",
    reverse: true,
    features: [
      {
        id: 1,
        icon: Zap,
        title: "Central Rule Management",
        desc: "Configure pricing, discounts, and approval rules in one dashboard.",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
      },
      {
        id: 2,
        icon: Layers,
        title: "Standardised Processes",
        desc: "Ensure consistent behaviour across all quotes and users.",
        image: "https://images.unsplash.com/photo-1556155092-490a1ba16284",
      },
      {
        id: 3,
        icon: BarChart3,
        title: "Easy System Control",
        desc: "Update rules quickly without impacting ongoing operations.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
      },
      {
        id: 4,
        icon: BarChart3,
        title: "Scalable Configuration",
        desc: "Support growing business needs without losing control over pricing logic.",
        image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
      },
    ],
  },
];
const intelligenceTabs = [
  {
    label: "Pricing Rules",
    title: "Pricing",
    subtitle: "Rules — Intelligent, Rule-Based Pricing Control",
    desc: "Define flexible pricing rules based on quantity, customer type, geography, product category, or any custom condition. Whether it’s volume-based pricing, tiered pricing, or negotiated enterprise rates, the system automatically applies the correct logic during quote creation.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    features: [
      {
        title: "Flexible Rule Configuration",
        desc: "Define pricing logic based on quantity, customer type, region, or custom conditions.",
      },
      {
        title: "Automatic Price Application",
        desc: "Apply the correct pricing rules instantly during quote creation without manual input.",
      },
      {
        title: "Support Complex Pricing Models",
        desc: "Handle volume-based, tiered, and customer-specific pricing with ease.",
      },
      {
        title: "Consistent & Error-Free Pricing",
        desc: "Ensure every quote follows business rules, reducing errors and approval dependency.",
      },
    ],
  },
  {
    label: "Dynamic Pricing",
    title: "Dynamic",
    subtitle: "Pricing Engine — Real-Time Price Calculation",
    desc: "The dynamic pricing engine calculates prices instantly based on predefined rules, market conditions, and selected configurations. As sales reps build a quote, pricing updates in real time — reflecting discounts, bundles, taxes, and custom conditions automatically.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    features: [
      {
        title: "Real-Time Price Updates",
        desc: "Automatically recalculate pricing as products, quantities, or conditions change.",
      },
      {
        title: "Rule-Based Calculations",
        desc: "Apply pricing logic, taxes, and discounts instantly without manual effort.",
      },
      {
        title: "Eliminate Manual Work",
        desc: "Remove dependency on spreadsheets and reduce calculation errors.",
      },
      {
        title: "Accurate & Up-to-Date Pricing",
        desc: "Ensure every quote reflects the latest pricing and business rules.",
      },
    ],
  },
  {
    label: "Discount Management",
    title: "Discount",
    subtitle: "Management — Controlled Flexibility Without Margin Loss",
    desc: "Enable flexible discounting while maintaining full control over profitability. The Eazy CRM supports percentage-based, fixed-value, tiered volume, and promotional discounts — all governed by predefined rules and approval thresholds.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    features: [
      {
        title: "Flexible Discount Types",
        desc: "Support percentage, fixed, tiered, and promotional discounts.",
      },
      {
        title: "Approval-Based Control",
        desc: "Trigger approvals when discounts exceed defined limits.",
      },
      {
        title: "Margin Protection",
        desc: "Ensure discounts stay within profitable boundaries.",
      },
      {
        title: "Standardised Discounting",
        desc: "Maintain consistency across all deals and sales teams.",
      },
    ],
  },
  {
    label: "Customer Discounts",
    title: "Customer",
    subtitle: "Discounts — Personalized Pricing at Scale",
    desc: "Offer tailored pricing to specific customers or segments without creating complexity. Define customer-specific price lists, negotiated rates, or contract-based pricing agreements that are automatically applied during quoting.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    features: [
      {
        title: "Customer-Specific Pricing",
        desc: "Define unique price lists for individual customers or segments.",
      },
      {
        title: "Auto-Applied Agreements",
        desc: "Apply negotiated rates automatically during quote creation.",
      },
      {
        title: "Consistent Pricing Rules",
        desc: "Maintain uniform pricing across repeat transactions.",
      },
      {
        title: "Improved Customer Experience",
        desc: "Deliver personalised pricing quickly and accurately.",
      },
    ],
  },
  {
    label: "Seasonal Pricing",
    title: "Seasonal",
    subtitle: "Pricing — Adapt to Market Demand",
    desc: "Adjust pricing dynamically based on time-bound factors such as seasons, demand cycles, or market trends. Define start and end dates for pricing changes and automate their application during the relevant period.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    features: [
      {
        title: "Time-Based Pricing Rules",
        desc: "Set pricing changes with defined start and end dates.",
      },
      {
        title: "Demand-Based Adjustments",
        desc: "Align pricing with seasonal trends and market conditions.",
      },
      {
        title: "Automated Price Application",
        desc: "Apply seasonal pricing without manual intervention.",
      },
      {
        title: "Optimise Revenue Strategy",
        desc: "Maximise profits during peak demand and clear stock during slow periods.",
      },
    ],
  },
  {
    label: "Promotional Campaigns",
    title: "Promotional",
    subtitle: "Campaigns — Time-Bound Offers with Full Control",
    desc: "Run targeted promotional pricing campaigns with defined rules, durations, and tracking. Apply special pricing or discounts for specific products, customer segments, or campaigns — all within controlled timelines.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    features: [
      {
        title: "Campaign-Based Pricing",
        desc: "Create targeted offers for products or customer segments.",
      },
      {
        title: "Defined Time Windows",
        desc: "Set start and end dates for promotional pricing.",
      },
      {
        title: "Performance Tracking",
        desc: "Monitor campaign effectiveness and pricing impact.",
      },
      {
        title: "Auto Revert Pricing",
        desc: "Restore original pricing automatically after campaign ends.",
      },
    ],
  },
];

export default function Cpq() {
  return (
    <>
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <MetaComponent meta={metadata} />
        <Header4 />
        <div id="wrapper" className="wrap">
          <CommonBannerOne
            // showTopPill
            topPillText="Deal Management"
            titleHighlight="A Configure,"
            title="Price, Quote — Faster Deals with CPQ"
            description="Complex products and custom pricing slow down deals. The Eazy CRM's CPQ module guides your sales team through product configuration, applies the right pricing rules automatically, and generates professional quotes with approval workflows — so deals move faster and margins stay protected."
            features={[
              { icon: featureIcon1, label: "Database power" },
              { icon: featureIcon2, label: "Spreadsheet ease" },
              { icon: featureIcon3, label: "AI brains" },
            ]}
            primaryButton={{
              show: true,
              text: "Start Your Free Trial",
              showArrow: true,
            }}
            showPlayButton
            playButtonIcon={PlayIcon}
            // showTextButton
            showGuaranteeText
            // guaranteeText="No credit card required · Free demo available"`
            bannerImage={bannerImage}
          />
          <CPQConfigurationRules
            titleHighlight="Configuration"
            titleMain="Rules — Enforce Accuracy with Smart Validation"
            description="At the core of every successful quote is correct product configuration. The Eazy CRM allows you to define detailed configuration rules that control how products can be combined, ensuring compatibility and preventing invalid selections."
            cards={[
              {
                color: "blue",
                title: "Required Dependencies",
                desc: "Automatically enforce mandatory add-ons or components when a product is selected, ensuring complete and valid configurations every time.",
              },
              {
                color: "teal",
                title: "Optional Components",
                desc: "Allow flexible product customisation with optional add-ons that can be included based on customer needs without breaking configuration rules.",
              },
              {
                color: "red",
                title: "Exclusion Rules",
                desc: "Prevent incompatible product combinations by defining restrictions, ensuring only valid and feasible configurations are allowed.",
              },
              {
                color: "orange",
                title: "Conditional Logic",
                desc: "Apply dynamic rules where product selections trigger specific conditions, such as enabling or restricting related options automatically.",
              },
              {
                color: "green",
                title: "Auto Configuration",
                desc: "Automatically suggest or apply compatible components based on selected products, reducing manual effort and speeding up quote creation.",
              },
              {
                color: "purple",
                title: "Validation Checks",
                desc: "Run real-time validation to catch configuration errors instantly, ensuring every quote is accurate before it is shared with customers.",
              },
            ]}
          />
          <ContentCardsScroll
            titleHighlight="Configuration"
            titleText="Engine — Guided Selling for Faster Decisions"
            description="The configuration engine acts as a guided selling assistant for your
            sales team. Instead of manually figuring out product combinations,
            reps are taken through a step-by-step configuration flow that
            simplifies even the most complex offerings.."
            image={{
              src: "https://images.unsplash.com/photo-1618477247222-acbdb0e159b3",
              alt: "CPQ Dashboard",
            }}
            scrollCardsUp={[
              {
                title: "Step-by-Step Guidance",
                desc: "Guide sales reps through a structured configuration journey, making complex product setups easy to understand and execute.",
                icon: Wand2,
              },
              {
                title: "Dynamic Option Filtering",
                desc: "Display only relevant options based on previous selections, reducing clutter and eliminating decision fatigue.",
                icon: Filter,
              },
              {
                title: "Smart Recommendations",
                desc: "Automatically suggest compatible products, upgrades, or add-ons to improve configuration quality and deal value.",
                icon: Sparkles,
              },
            ]}
            scrollCardsDown={[
              {
                title: "Error Prevention",
                desc: "Validate selections in real time to prevent invalid combinations and ensure technically correct configurations.",
                icon: ShieldCheck,
              },
              {
                title: "Faster Onboarding",
                desc: "Enable new sales reps to start selling quickly with intuitive, guided workflows that require minimal training.",
                icon: Rocket,
              },
              {
                title: "Consistent Selling",
                desc: "Standardise how products are configured across teams, ensuring uniformity and reducing dependency on individual expertise.",
                icon: Layers,
              },
            ]}
          />
          <ConfigTemplateEngine
            titleTextStart="Configuration Templates"
            titleHighlight="Standardize"
            titleTextEnd="and Scale Best Practices"
            description="Many businesses repeatedly sell similar configurations. With configuration templates, you can save frequently used product setups and reuse them instantly for future deals. Templates help standardize your sales process by ensuring that commonly sold combinations follow proven structures. Sales reps can start with a pre-built configuration and make minor adjustments instead of building from scratch."
            features={[
              {
                title: "Pre-Built Templates",
                desc: "Save frequently used product configurations and reuse them instantly for similar deals.",
                icon: Layers,
              },
              {
                title: "Faster Quote Creation",
                desc: "Start with ready-made setups instead of building configurations from scratch, reducing turnaround time.",
                icon: Smile,
              },
              {
                title: "Standardised Selling",
                desc: "Ensure commonly sold combinations follow proven structures across all sales reps.",
                icon: LineChart,
              },
              {
                title: "Easy Customisation",
                desc: "Quickly tweak templates to match specific customer requirements without disrupting the base structure.",
                icon: Users,
              },
              {
                title: "Reduced Manual Effort",
                desc: "Minimise repetitive work and free up sales teams to focus on closing deals.",
                icon: ShieldCheck,
              },
              {
                title: "Scalable Workflows",
                desc: "Handle large volumes of quotes efficiently using consistent, repeatable configuration models.",
                icon: Settings,
              },
            ]}
          />
          <CpqProductBundles
            titleHighlight="Product"
            title="Bundles Simplify Complex Offerings"
            leadText="Product bundles allow you to group multiple products or services into a single offering with predefined pricing. Instead of quoting each item separately, sales reps can select a bundle that automatically includes all required components."
            description="Bundles can be priced as a fixed package, calculated as a sum of components, or adjusted with bundle-specific discounts. The system also validates stock availability and compatibility within the bundle."
            features={[
              {
                title: "Bundle Creation",
                desc: "Group related products or services into a single offering for simplified selling.",
              },
              {
                title: "Flexible Pricing Models",
                desc: "Define bundle pricing as fixed, dynamic, or discount-based depending on your strategy.",
              },
              {
                title: "Auto-Included Components",
                desc: "Ensure all necessary components are automatically included within each bundle.",
              },
              {
                title: "Compatibility Validation",
                desc: "Validate bundled items to ensure they work together without conflicts.",
              },
              {
                title: "Discount Management",
                desc: "Apply bundle-level promotional pricing to increase conversions.",
              },
              {
                title: "Increase Deal Value",
                desc: "Encourage bundled purchases and boost revenue per deal.",
              },
            ]}
          />
          <CpqProductCatalogue
            titleHighlight="Product"
            title={
              <>
                Catalogue — Centralized,
                <br /> Scalable Product Management
              </>
            }
            description="The product catalogue serves as the single source of truth for all your offerings. Manage products with details such as MRP, pricing tiers, categories, specifications, and availability all in one centralized system.You can organize products into structured categories, define multiple pricing levels, and ensure that every quote pulls accurate, up-to-date information."
            image={{
              src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
              alt: "Business Discussion",
            }}
            leftItems={[
              {
                icon: BarChart3,
                title: "Centralised Product Data",
                desc: "Manage product details, specifications, and pricing from one unified platform.",
              },
              {
                icon: Layers,
                title: "Category Management",
                desc: "Organise products into structured categories for easy navigation and selection.",
              },
              {
                icon: CheckCircle,
                title: "Multi-Level Pricing",
                desc: "Set different pricing tiers based on customer segments, regions, or deal types.",
              },
            ]}
            rightItems={[
              {
                icon: Briefcase,
                title: "Real-Time Updates",
                desc: "Ensure all teams access the latest product data and pricing without delays.",
              },
              {
                icon: HeartPulse,
                title: "Inventory Awareness",
                desc: "Track stock availability and prevent quoting unavailable products.",
              },
              {
                icon: Plane,
                title: "Consistent Data Control",
                desc: "Eliminate errors caused by outdated spreadsheets or disconnected systems.",
              },
            ]}
          />
          <ZunoAiFeature2
            titleHighlight="Dynamic"
            titleRest="Pricing That Protects Margins"
            description="Pricing is where deals are won — or lost. The Eazy CRM’s CPQ pricing engine ensures every quote reflects the right price, the right discount, and the right margin — automatically. By combining rule-based logic with real-time calculations, your sales team can confidently price deals without manual effort or risk."
            tabs={intelligenceTabs}
          />
          {workflowsone.map((item, index) => (
            <CpqQuoteWorkflow
              key={index}
              badgeText={item.badgeText}
              titleHighlight={item.titleHighlight}
              titleText={item.titleText}
              description={item.description}
              featureHeader={item.featureHeader}
              featureSubText={item.featureSubText}
              features={item.features}
              reverse={item.reverse}
            />
          ))}

          <CpqDealControls
            titleHighlight="Quote"
            title="Workflow — Structured Approval Process"
            description1="Manage quote approvals through a clearly defined workflow that ensures every quote follows the right process before reaching the customer."
            description2="Quotes can be routed through multiple stages — such as sales manager review, finance validation, or leadership approval — based on predefined conditions. This reduces risks, ensures compliance with pricing policies, and improves accountability across teams."
            buttonText="Get Started"
            reverse={false}
            cards={[
              {
                icon: <FileText size={36} />,
                title: "Multi-Stage Approvals",
                desc: "Route quotes through sales, finance, or leadership for validation.",
              },
              {
                icon: <HardHat size={36} />,
                title: "Rule-Based Routing",
                desc: "Trigger workflows automatically based on deal size, discount, or conditions.",
              },
              {
                icon: <Paintbrush size={36} />,
                title: "Process Visibility",
                desc: "Track quote status across every stage of the approval cycle.",
              },
              {
                icon: <Building2 size={36} />,
                title: "Improved Accountability",
                desc: "Ensure every stakeholder reviews and approves where required.",
              },
            ]}
          />
          {workflows.map((item, index) => (
            <CpqQuoteWorkflow
              key={index}
              featureHeader={item.featureHeader}
              featureSubText={item.featureSubText}
              features={item.features}
              reverse={item.reverse}
            />
          ))}
          <CpqFaq />
          <Brands title="Trusted by teams building better businesses" />

          <VideoComponent
            videoSrc="/assets/images/media/logo-video.mp4"
            posterImage="/assets/images/media/lexend_vid_home-6.jpg"
          />
          <div className="border-top"></div>
          <Cta2
            title="Close Complex Deals Faster With CPQ"
            description="The Eazy CRM's CPQ module removes pricing bottlenecks from your sales process."
            primaryBtnText="Start Free Trial"
            primaryBtnLink="/"
            secondaryBtnText="See CPQ Demo"
            secondaryBtnLink="/"
          />
        </div>
        <Footer1 />
      </div>
    </>
  );
}
