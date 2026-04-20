import Header4 from "@/components/headers/Header4";

import Footer1 from "@/components/footers/Footer1";
import CpqCta from "@/components/homes/home-4/CpqCta";
import CpqFaq from "@/components/homes/home-6/CpqFaq";
import MetaComponent from "@/components/common/MetaComponent";
import FormsAndLandingPageOne from "@/components/innerpages/features/FormsAndLandingPage/FormsAndLandingPageOne";
import VideoComponent from "@/components/ReusableComponents/VideoComponent";
import Brands from "@/components/ReusableComponents/Brands";
import Cta2 from "@/components/ReusableComponents/Cta2";
import ZunoAiFeature2 from "@/components/ReusableComponents/ZunoAiFeatures2";
import SplitFeatureShowcase from "@/components/ReusableComponents/SplitFeatureShowcase";
import { Layers, LineChart, Settings, ShieldCheck, Smile, Users } from "lucide-react";
import ConfigTemplateEngine from "@/components/ReusableComponents/ConfigTemplateEngine";
import FloatingCardsHero from "@/components/ReusableComponents/FloatingCardsHero";

const metadata = {
  title:
    "Account Management Software India — Customer Account CRM | The Eazy CRM.",
  description:
    "Manage customer accounts with a complete 360° view using The Eazy CRM. Track company data, relationships, hierarchies, and customer success in one powerful account management system.",
};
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

export default function FormsAndLandingPage() {
  return (
    <>
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <MetaComponent meta={metadata} />
        <Header4 />
        <div id="wrapper" className="wrap">
          <FormsAndLandingPageOne
            variant="light"
            badge="New Feature"
            badgeIcon="Sparkles"
            title="Stop Doing Manually What a"
            titleHighlight="Machine Can Do"
            highlightAfter={true}
            description="The Eazy CRM's automation engine handles your repetitive work so your team can focus on closing revenue and building relationships."
            primaryText="Start Free Trial"
            primaryHref="#"
            primaryIcon="Zap"
            secondaryText="See a Live Demo"
            secondaryHref="#"
            secondaryIcon="Play"
            stats={[
              { value: "10,000+", label: "Active Users" },
              { value: "99.9%", label: "Uptime SLA" },
              { value: "3×", label: "Faster Sales Cycle" },
            ]}
          />
          <SplitFeatureShowcase
                      titleHighlight="Smart Billing"
                      title="Features That Scale With You"
                      description="Everything you need to handle complex invoicing workflows, from GST compliance to multi-currency exports — all from a single platform."
                      features={[
                        {
                          tag: "Billing",
                          title: "GST Compliant Invoicing",
                          description:
                            "Generate fully GST-compliant sales invoices directly from your CRM with complete accuracy and zero manual effort.",
                          imgSrc:
                            "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
                          buttonText: "Explore Billing",
                          capabilities: [
                            {
                              number: 1,
                              title: "HSN/SAC Code Assignment",
                              detail: "Automatic code mapping to products.",
                            },
                            {
                              number: 2,
                              title: "CGST/SGST Splitting",
                              detail: "Smart tax splitting based on state laws.",
                            },
                          ],
                        },
                        {
                          tag: "International",
                          title: "Multi-Currency Export",
                          description:
                            "Create professional export invoices with automated real-time conversion rates across 150+ currencies.",
                          imgSrc:
                            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                          buttonText: "View Export Options",
                          capabilities: [
                            {
                              number: 1,
                              title: "Automatic Exchange Rates",
                              detail: "Updated daily via secure banking APIs.",
                            },
                            {
                              number: 2,
                              title: "Export Compliant Formats",
                              detail:
                                "Includes all strict international billing requirements.",
                            },
                          ],
                        },
                        {
                          tag: "Analytics",
                          title: "Revenue Intelligence",
                          description:
                            "Understand your revenue streams with AI-powered analytics, smart forecasting, and live pipeline visibility.",
                          imgSrc:
                            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                          buttonText: "See Analytics",
                          capabilities: [
                            {
                              number: 1,
                              title: "Predictive Forecasting",
                              detail: "BERT-based models with 94% accuracy.",
                            },
                            {
                              number: 2,
                              title: "Live Pipeline View",
                              detail: "Real-time deal stage monitoring.",
                            },
                          ],
                        },
                      ]}
                    />
         
          <ZunoAiFeature2
            titleHighlight="Dynamic"
            titleRest="Pricing That Protects Margins"
            description="Pricing is where deals are won — or lost. The Eazy CRM’s CPQ pricing engine ensures every quote reflects the right price, the right discount, and the right margin — automatically. By combining rule-based logic with real-time calculations, your sales team can confidently price deals without manual effort or risk."
            tabs={intelligenceTabs}
            reverse={true}
          />
           <FloatingCardsHero
            badgeText="Modern Enterprise Solutions"
            titleHighlight="Build"
            titleSecondary="Scalable\nSystems Faster"
            description="Empower your technical teams with automated deployments,\nsecure cloud infrastructure, and real-time observability."
            buttonText="Start Building Now"
            bottomText="Free for open source projects"
            features={[
              {
                iconName: "Cpu",
                title: "Compute Engine",
                desc: "Auto-scaling nodes",
                color: "#6366f1",
                pos: "tl",
              },
              {
                iconName: "Lock",
                title: "Zero Trust",
                desc: "Identity-based security",
                color: "#10b981",
                pos: "ml",
              },
              {
                iconName: "HardDrive",
                title: "Block Storage",
                desc: "High-IOPS SAN",
                color: "#f59e0b",
                pos: "bl",
              },
              {
                iconName: "Activity",
                title: "Live Metrics",
                desc: "EBPF-based monitoring",
                color: "#ef4444",
                pos: "tr",
              },
              {
                iconName: "Network",
                title: "Global Mesh",
                desc: "Anycast network routing",
                color: "#8b5cf6",
                pos: "mr",
              },
              {
                iconName: "Cloud",
                title: "Multi-Cloud",
                desc: "Native AWS/GCP/Azure",
                color: "#06b6d4",
                pos: "br",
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
          {/*           
          <MoreFlexible />
          <Collaboration />
          <CpqApproveQuotes /> */}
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
