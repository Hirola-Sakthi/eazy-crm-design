import Header4 from "@/components/headers/Header4";
import Footer1 from "@/components/footers/Footer1";
import CpqCta from "@/components/homes/home-4/CpqCta";
import CpqFaq from "@/components/homes/home-6/CpqFaq";
import MetaComponent from "@/components/common/MetaComponent";
import CampaignManagementOne from "@/components/innerpages/features/CampaignManagement/CampaignManagementOne";
import VideoComponent from "@/components/ReusableComponents/VideoComponent";
import Brands from "@/components/ReusableComponents/Brands";
import Cta2 from "@/components/ReusableComponents/Cta2";
import TeamImage from "/assets/images/common/team-power-section-img.png";
import DealPipelineOverview from "@/components/ReusableComponents/DealPipelineOverview";
import FeatureTabsScroll from "@/components/ReusableComponents/FeatureTabsScroll";
import PurchaseFeatures from "@/components/ReusableComponents/PurchaseFeatures";
import { Cloud, MonitorCog, RefreshCw, ShieldCheck } from "lucide-react";
import BusinessSolutionsOverview from "@/components/ReusableComponents/BusinessSolutionsOverview";
import AccordionFeatureShowcase from "@/components/ReusableComponents/AccordionFeatureShowcase";

const metadata = {
  title:
    "Account Management Software India — Customer Account CRM | The Eazy CRM.",
  description:
    "Manage customer accounts with a complete 360° view using The Eazy CRM. Track company data, relationships, hierarchies, and customer success in one powerful account management system.",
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
];
export default function CampaignManagement() {
  return (
    <>
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <MetaComponent meta={metadata} />
        <Header4 />
        <div id="wrapper" className="wrap">
          <div id="brandlogowhite">
            <CampaignManagementOne variant="white" />
          </div>
          <PurchaseFeatures
            features={PURCHASE_FEATURES}
            sectionBadge="Module Overview"
            sectionTitle="Purchase Management"
            sectionSubtitle="Everything your team needs to control, track, and optimise procurement."
            ctaLabel="Learn More"
            layout="alternate"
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
          <FeatureTabsScroll
            titleHighlight="AI & Data"
            title="Intelligence"
            description="Experience the next generation of sidebar-synchronized feature tours, designed for complex enterprise workflows."
            features={[
              {
                title: "Churn Prediction",
                iconName: "TrendingDown",
                tag: "Retention",
                description:
                  "Identify at-risk customers before they leave with AI-powered churn prediction models analyzing 50+ engagement signals.",
                image:
                  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80",
                capabilities: [
                  {
                    title: "Risk Scoring",
                    detail:
                      "Dynamic health scores updated every 6 hours based on platform activity.",
                  },
                  {
                    title: "Engagement Logs",
                    detail:
                      "Visual timeline of every customer touchpoint and feature interaction.",
                  },
                ],
              },
              {
                title: "History Summariser",
                iconName: "BookOpen",
                tag: "Automation",
                description:
                  "Zuno AI automatically distills thousands of communication logs into a concise, 1-paragraph summary for every account.",
                image:
                  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1000&q=80",
                capabilities: [
                  {
                    title: "Natural Language",
                    detail:
                      "Human-like summaries that capture sentiment and key action items.",
                  },
                  {
                    title: "Quick Context",
                    detail:
                      "Save agents 15+ minutes per call with instant history indexing.",
                  },
                ],
              },
              {
                title: "Renewal Agent",
                iconName: "Bell",
                tag: "Revenue",
                description:
                  "Smart reminder agents that trigger renewal sequences automatically based on contract expiry and usage depth.",
                image:
                  "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1000&q=80",
                capabilities: [
                  {
                    title: "Auto-Alerts",
                    detail:
                      "Multi-channel notifications via WhatsApp, Email, and Slack.",
                  },
                  {
                    title: "Pacing Alerts",
                    detail:
                      "Flag if account growth is slower than previous quarters.",
                  },
                ],
              },
              {
                title: "Feedback Analyser",
                iconName: "MessageSquare",
                tag: "Sentiment",
                description:
                  "Real-time sentiment analysis of NPS surveys, support tickets, and sales calls to pinpoint product gaps.",
                image:
                  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80",
                capabilities: [
                  {
                    title: "Emotional AI",
                    detail:
                      "Classify tone as Frustrated, Satisfied, or Neutral automatically.",
                  },
                  {
                    title: "Tag Cloud",
                    detail:
                      "Visual highlights of recurring keywords across all feedback sources.",
                  },
                ],
              },
              {
                title: "AI Talk Tracks",
                iconName: "Mic",
                tag: "Enablement",
                description:
                  "Generate dynamic call scripts based on real-time competitor mentions and customer objections during live demos.",
                image:
                  "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1000&q=80",
                capabilities: [
                  {
                    title: "Battlecards",
                    detail:
                      "Instant pop-ups with competitive advantages during sales calls.",
                  },
                  {
                    title: "Objection Handling",
                    detail:
                      "Pre-written responses for 99+ common customer concerns.",
                  },
                ],
              },
              {
                title: "AI CSM Engine",
                iconName: "Cpu",
                tag: "Scale",
                description:
                  "Automate routine Customer Success tasks, allowing your team to manage 10x more accounts without hiring.",
                image:
                  "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1000&q=80",
                capabilities: [
                  {
                    title: "Health Monitoring",
                    detail:
                      "Automated intervention when account health starts to slide.",
                  },
                  {
                    title: "Expansion Sync",
                    detail:
                      "Identify upsell opportunities based on seat and feature usage.",
                  },
                ],
              },
            ]}
          />
          {/* <Label text="AccordionFeatureShowcase" /> */}
          <div id="accordionfeature">
            <AccordionFeatureShowcase variant="white" />          
          </div>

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
