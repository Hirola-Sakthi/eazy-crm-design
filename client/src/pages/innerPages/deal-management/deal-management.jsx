import Header4 from "@/components/headers/Header4";

import Footer1 from "@/components/footers/Footer1";
import EssentialTool from "@/components/innerpages/features/EssentialTool";
import Possibilities from "@/components/innerpages/features/Possibilities";
import ModularService from "@/components/innerpages/features/ModularService";
import TeamPower from "@/components/innerpages/features/TeamPower";
import DealMnagementFaq from "@/components/homes/home-6/DealMnagementFaq";
import DealManagementThree from "@/components/innerpages/features/DealManagement/DealManagementThree";
import VideoComponent from "@/components/ReusableComponents/VideoComponent";
import Brands from "@/components/ReusableComponents/Brands";
import Cta2 from "@/components/ReusableComponents/Cta2";
import DealPipelineOverview from "@/components/ReusableComponents/DealPipelineOverview";
import TeamImage from "/assets/images/common/team-power-section-img.png";
import FeatureTabsScroll from "@/components/ReusableComponents/FeatureTabsScroll";
import BusinessSolutionsOverview from "@/components/ReusableComponents/BusinessSolutionsOverview";
import { Cloud, MonitorCog, RefreshCw, ShieldCheck } from "lucide-react";
import PurchaseFeatures from "@/components/ReusableComponents/PurchaseFeatures";
import bannerImage from "/assets/images/common/possibilities-section-main-image.webp";
import CommonBannerOne from "@/components/ReusableComponents/CommonBannerOne";

const metadata = {
  title:
    "Career || Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
};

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
];
export default function DealManagement() {
  return (
    <>
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <Header4 />
        <div id="wrapper" className="wrap">
          <CommonBannerOne
            showTopPill
            topPillText="Deal Management"
            titleHighlight="Visual,"
            title="Deal Pipeline Management"
            description="Most sales managers don't have a pipeline problem — they have a visibility problem. The Eazy CRM gives your entire team a real-time, visual view of every deal, at every stage, with weighted revenue forecasting built in. Move deals with drag-and-drop, track every activity, and never let a hot deal go cold again."
            primaryButton={{
              show: true,
              text: "View Live Pipeline",
              showArrow: false,
            }}
            // showPlayButton
            // playButtonIcon={PlayIcon}
            showTextButton
            showGuaranteeText
            guaranteeText="No credit card required · Free demo available"
            bannerImage={bannerImage}
            imageStyle="style2"
          />
          <DealPipelineOverview
            titleHighlight="See Your"
            titleMain="Entire Pipeline at a Glance"
            description="The Eazy CRM's Kanban deal board shows every open deal, organised by stage, value, and priority. Drag deals between stages as they progress. Colour-coded priority flags help reps focus on what matters most."
            image={TeamImage}
            features={[
              {
                title: "Visual Kanban Pipeline",
                text: "Drag and drop deals across stages for faster pipeline control.",
              },
              {
                title: "Multi-Pipeline Management",
                text: "Run separate pipelines for products, teams, or regions.",
              },
              {
                title: "Fully Custom Deal Stages",
                text: "Define stage names, win probabilities, and ordering.",
              },
              {
                title: "Deal Priority & Classification",
                text: "Organize deals by urgency and business type.",
              },
            ]}
          />
          <DealManagementThree />
          <PurchaseFeatures
            features={PURCHASE_FEATURES}
            sectionBadge="Module Overview"
            sectionTitle="Purchase Management"
            sectionSubtitle="Everything your team needs to control, track, and optimise procurement."
            ctaLabel="Learn More"
            layout="alternate"
          />
          <FeatureTabsScroll
            titleHighlight="Next-Gen"
            title="SaaS Operations"
            description="Scroll down to witness how our specialized modules synchronize to provide a world-class business management experience."
            features={[
              {
                title: "Cloud Infrastructure",
                tag: "Core",
                bg: "bg-purple",
                desc: "Enterprise-grade cloud reliability with 99.99% uptime guarantees and global edge distribution for zero latency.",
                image:
                  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
                capabilities: [
                  {
                    title: "Auto-Scaling",
                    detail:
                      "Dynamic resource allocation based on real-time traffic spikes.",
                  },
                  {
                    title: "Edge Caching",
                    detail:
                      "Lightning fast content delivery via global CDN nodes.",
                  },
                ],
              },
              {
                title: "Security & Compliance",
                tag: "Trust",
                bg: "bg-pink",
                desc: "Bank-level encryption, multi-factor authentication, and automated compliance auditing to keep your data bulletproof.",
                image:
                  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
                capabilities: [
                  {
                    title: "SOC2 Type II",
                    detail:
                      "Industry-standard security certification for enterprise trust.",
                  },
                  {
                    title: "Zero Trust Arch",
                    detail:
                      "Granular access control and constant identity verification.",
                  },
                ],
              },
              {
                title: "Predictive AI",
                tag: "Intelligence",
                bg: "bg-green",
                desc: "Leverage machine learning to forecast demand, identify churn patterns, and automate routine operational tasks.",
                image:
                  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
                capabilities: [
                  {
                    title: "Anomaly Detection",
                    detail:
                      "Instant alerts on unusual business patterns or data shifts.",
                  },
                  {
                    title: "Smart Routing",
                    detail:
                      "AI-driven task assignment to the most efficient resources.",
                  },
                ],
              },
              {
                title: "Global Connectivity",
                tag: "Connect",
                bg: "bg-yellow",
                desc: "Seamlessly integrate with 500+ third-party services and APIs to create a truly unified business ecosystem.",
                image:
                  "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&q=80",
                capabilities: [
                  {
                    title: "API Gateway",
                    detail:
                      "Robust, documented endpoints for every business function.",
                  },
                  {
                    title: "Webhooks Engine",
                    detail:
                      "Real-time event notifications for all external integrations.",
                  },
                ],
              },
            ]}
          />
          <BusinessSolutionsOverview
            badgeText="Solutions"
            titleHighlight="Custom IT"
            titleLine1="Solutions"
            titleLine2="for Your Business"
            description="Our experienced team delivers innovative and reliable IT services tailored to your business needs, ensuring scalability, performance, and security—so you can focus on growth while we manage the technology that powers your success."
            showPlay
            playText="Watch Overview"
            bgText="The Eazy CRM"
            cards={[
              {
                icon: <MonitorCog size={28} />,
                title: "IT Consultancy",
                desc: "Professional guidance to optimize your IT infrastructure.",
                dark: true,
              },
              {
                icon: <Cloud size={28} />,
                title: "Cloud Computing",
                desc: "Scalable cloud solutions for modern enterprises.",
              },
              {
                icon: <ShieldCheck size={28} />,
                title: "Cyber Security",
                desc: "Advanced threat protection and data security.",
              },
              {
                icon: <RefreshCw size={28} />,
                title: "Backup & Recovery",
                desc: "Reliable backup systems and disaster recovery.",
                dark: true,
              },
            ]}
          />
          <DealMnagementFaq />
          <Brands title="Trusted by teams building better businesses" />

          <VideoComponent
            videoSrc="/assets/images/media/logo-video.mp4"
            posterImage="/assets/images/media/lexend_vid_home-6.jpg"
          />
          <div className="border-top"></div>
          <Cta2
            title="Your Pipeline Deserves Better Than a Spreadsheet"
            description="Get complete deal visibility with The Eazy CRM's visual pipeline management."
            primaryBtnText="Start Free Trial"
            primaryBtnLink="/"
            secondaryBtnText="See Pipeline Demo"
            secondaryBtnLink="/"
          />
        </div>
        <Footer1 />
      </div>
    </>
  );
}
