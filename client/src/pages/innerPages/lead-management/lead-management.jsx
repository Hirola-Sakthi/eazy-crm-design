import Header4 from "@/components/headers/Header4";

import Footer1 from "@/components/footers/Footer1";
import SecurityManagement from "@/components/innerpages/features/SecurityManagement";
import SpotLight from "@/components/innerpages/features/SpotLight";
import MeasureShips from "@/components/innerpages/features/MeasureShips";
import SiteFaster from "@/components/innerpages/features/SitesFaster";
import LeadManagementFaq from "@/components/homes/home-6/LeadManagementFaq";
import LeadManagementSectionOne from "@/components/innerpages/features/LeadManagementSectionOne";
import ZunoAiChatSectionOne from "@/components/innerpages/features/ZunoAiChatSectionOne";
import LeadManagementSectionTwo from "@/components/innerpages/features/LeadManagementSectionTwo";
import LeadManagementTwo from "@/components/innerpages/features/LeadManagement/LeadManagementTwo";
import LeadManagementThree from "@/components/innerpages/features/LeadManagement/LeadManagementThree";
import bannerImage from "/assets/images/common/measure-ships-main-img.svg";

import {
  AlertCircle,
  ArrowLeftRight,
  BarChart3,
  Eye,
  Package,
  RefreshCw,
  Search,
  Users,
  Warehouse,
  Zap,
} from "lucide-react";
import VideoComponent from "@/components/ReusableComponents/VideoComponent";
import Brands from "@/components/ReusableComponents/Brands";
import Cta2 from "@/components/ReusableComponents/Cta2";
import FeatureCards from "@/components/ReusableComponents/FeatureCards";
import FeatureTabsHorizontal from "@/components/ReusableComponents/FeatureTabsHorizontal";
import ImageContentSteps from "@/components/ReusableComponents/ImageContentSteps";
import WhyIntegrationsMatterOne from "@/components/ReusableComponents/WhyIntegrationsMatterOne";
import CommonBannerOne from "@/components/ReusableComponents/CommonBannerOne";

const metadata = {
  title:
    "Career || Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
};
const whyImage = "https://images.unsplash.com/photo-1522071820081-009f0129c71c";
const whySubtitle =
  "Explore our standout features designed to deliver exceptional performance and value, distinguishing us from the competition.";
const whyCards = [
  {
    icon: <RefreshCw size={22} />,
    title: "Real-time Analytics",
    desc: "Gain actionable insights with real-time analytics to monitor and improve lead performance.",
  },
  {
    icon: <AlertCircle size={22} />,
    title: "Customizable Reports",
    desc: "Automate and customize reports to streamline sales and lead management workflows.",
  },
  {
    icon: <Users size={22} />,
    title: "Mobile Accessibility",
    desc: "Manage leads anytime, anywhere with our fully mobile-optimized platform.",
  },
  {
    icon: <Eye size={22} />,
    title: "Enhanced Security",
    desc: "Protect sensitive lead data with enterprise-grade security and compliance controls.",
  },
];
export default function LeadManagement() {
  return (
    <>
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <Header4 />
        <div id="wrapper" className="wrap">
          <CommonBannerOne
            // showTopPill
            // topPillText="Deal Management"
            titleHighlight="Capture,"
            title="qualify,and convert every lead with ease"
            description="Never let a potential customer slip through the cracks. The Eazy CRM captures leads from multiple sources, scores them with AI, assigns them instantly, and tracks every interaction — so your team can focus on closing, not chasing."
            primaryButton={{
              show: true,
              text: "SIGN UP FOR FREE",
              showArrow: false,
            }}
            // showPlayButton
            // playButtonIcon={PlayIcon}
            // showTextButton
            showGuaranteeText
            // guaranteeText="No credit card required · Free demo available"
            bannerImage={bannerImage}
          />
          <LeadManagementTwo />
          <LeadManagementThree />
          <WhyIntegrationsMatterOne
            titleHighlight="features"
            titlePrefix="Core"
            titleSuffix="that set us apart from the competition"
            subtitle={whySubtitle}
            image={whyImage}
            imageAlt="Why integrations matter"
            cards={whyCards}
            layout="split"
          />
          <FeatureCards
            // badge="Platform Features"
            // title="Everything You Need to Scale"
            highlightedTitle="Everything"
            title="You Need\nto Scale"
            subtitle="Never let a potential customer slip through the cracks. The Eazy CRM captures leads from multiple sources, scores them with AI, assigns them instantly, and tracks every interaction — so your team can focus on closing, not chasing.."
            columns={3}
            // bgColor="rgba(0,0,0,0.07)"
            features={[
              {
                icon: Warehouse,
                title: "Multi-Warehouse",
                desc: "Unlimited godowns with per-location stock",
              },
              {
                icon: Package,
                title: "Batch Tracking",
                desc: "Full lifecycle with FEFO enforcement",
              },
              {
                icon: Zap,
                title: "AI Forecasting",
                desc: "Demand-based reorder by Zuno AI",
              },
              {
                icon: BarChart3,
                title: "Live Analytics",
                desc: "Real-time counts and valuations",
              },
              {
                icon: Search,
                title: "Barcode Scanning",
                desc: "Instant product and batch lookup",
              },
              {
                icon: ArrowLeftRight,
                title: "Smart Transfers",
                desc: "Move stock between locations",
              },
            ]}
          />
          <FeatureTabsHorizontal
            titleHighlight="Intuitive"
            title="Management Suite"
            description="Experience seamless transitions between our core management modules with our high-performance horizontal tab interface."
            features={[
              {
                title: "Sales Automation",
                tag: "Sales",
                bg: "bg-purple",
                desc: "Streamline your sales funnel with automated lead scoring, prospect tracking, and real-time conversion analytics.",
                image:
                  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
                capabilities: [
                  {
                    title: "Lead Scoring",
                    detail:
                      "AI-driven prioritization of your most valuable prospects.",
                  },
                  {
                    title: "Pipeline View",
                    detail:
                      "Visual tracking of deal stages from discovery to close.",
                  },
                ],
              },
              {
                title: "Customer Support",
                tag: "Support",
                bg: "bg-pink",
                desc: "Deliver exceptional service with integrated ticketing, unified communication channels, and instant response templates.",
                image:
                  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
                capabilities: [
                  {
                    title: "Unified Inbox",
                    detail:
                      "Consolidated messages from email, chat, and social media.",
                  },
                  {
                    title: "SLA Management",
                    detail:
                      "Automatic tracking of response times and resolution targets.",
                  },
                ],
              },
              {
                title: "Inventory Control",
                tag: "Operate",
                bg: "bg-green",
                desc: "Maintain perfect stock levels with real-time tracking, automated low-stock alerts, and predictive reordering.",
                image:
                  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
                capabilities: [
                  {
                    title: "Smart Reordering",
                    detail:
                      "Automated purchase orders based on AI demand forecasts.",
                  },
                  {
                    title: "Warehouse Sync",
                    detail:
                      "Real-time updates across multiple locations and channels.",
                  },
                ],
              },
              {
                title: "Advanced Analytics",
                tag: "Insights",
                bg: "bg-yellow",
                desc: "Transform your business data into actionable insights with custom dashboards and automated revenue reporting.",
                image:
                  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
                capabilities: [
                  {
                    title: "Custom Dashboards",
                    detail:
                      "Tailored visual reports for every department's KPIs.",
                  },
                  {
                    title: "Profitability Ratios",
                    detail:
                      "Instant analysis of margins across products and regions.",
                  },
                ],
              },
            ]}
          />

          <ImageContentSteps
            titleHighlight="We provide"
            titleMain="the best process experience"
            description="Automate and customize reports to streamline sales and lead management workflows."
            image="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
            steps={[
              {
                title: "Briefing",
                description:
                  "First thing you determine the concept and model you want, then choose what colors and materials you want to use in your furniture.",
              },
              {
                title: "Qualify",
                description:
                  "When the briefing process is complete and what the client wants has been achieved. Then we carry out the execution of the desired concept.",
              },
              {
                title: "Convert",
                description:
                  "After the process is complete, we will immediately carry out the finishing stage and do it carefully to ensure there are no mistakes.",
              },
            ]}
          />

          {/* <ZunoAiChatSectionOne /> */}
          <LeadManagementFaq />
          <Brands title="Trusted by teams building better businesses" />
          <VideoComponent
            videoSrc="/assets/images/media/logo-video.mp4"
            posterImage="/assets/images/media/lexend_vid_home-6.jpg"
          />
          <div className="border-top"></div>
          <Cta2
            title="Run Your Entire Business Without the Chaos"
            description="Stop juggling multiple tools. Start running everything from one platform."
            primaryBtnText="Start Free Trial"
            primaryBtnLink="/"
            secondaryBtnText="Schedule a Demo"
            secondaryBtnLink="/"
          />
        </div>
        <Footer1 />
      </div>
    </>
  );
}
