import Header4 from "@/components/headers/Header4";

import Footer1 from "@/components/footers/Footer1";
import MetaComponent from "@/components/common/MetaComponent";

import VideoComponent from "@/components/homes/home-6/VideoComponent";
import ZunoCta from "@/components/innerpages/features/ZunoCta";
import ZunoAiBanner2 from "@/components/innerpages/features/ZunoAiBanner2";
import ZunoCta2 from "@/components/innerpages/features/ZunoCta2";
import zunoImg from "/assets/images/template/zunoImg.webp";
import ZunoFeaturesPrivacy from "@/components/ReusableComponents/ZunoFeaturesPrivacy";
import CustomerAIFeaturesAi from "@/components/ReusableComponents/CustomerAiFeaturesAi";
import ZunoHero from "@/components/ReusableComponents/ZunoHero";
import {
  Bell,
  BookOpen,
  MessageSquare,
  Mic2,
  TrendingDown,
  BrainCircuit,
} from "lucide-react";
// import CustomerAIFeaturesAi from "@/components/innerpages/features/CustomerAiFeaturesAi";
import FeatureTabsScroll from "@/components/ReusableComponents/FeatureTabsScroll";
import ZunoAiFeature2 from "@/components/ReusableComponents/ZunoAiFeatures2";

const metadata = {
  title: "AI CRM Software India — Zuno AI Agents | The Eazy CRM",
  description:
    " Meet Zuno AI — 15+ specialised AI agents for sales, customer success, finance, and operations. Built into The Eazy CRM. No third-party AI tools needed.",
};

export const data1 = [
  {
    id: 1,

    titleHighlight: "Lead Summary Agent",
    heading: "Win More Deals, Faster",
    description:
      "Instantly generate comprehensive lead profiles with AI-powered summaries. Zuno AI analyzes lead data, behaviour, and source to highlight key insights and engagement recommendations. This helps sales reps quickly understand prospects, personalize conversations, and respond faster without manually reviewing scattered information.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Lead Summary Agent Illustration",
  },
  {
    id: 2,
    titleHighlight: "Lead Scoring Agent",
    heading: "Focus on What Converts",
    description:
      "Automatically score leads using configurable AI models based on behaviour, demographics, and historical conversions. With A/B model testing and score history, your team can continuously optimize lead prioritization. This ensures sales reps focus on high-potential opportunities, improving efficiency and conversion rates.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Lead Scoring Agent Illustration",
  },
  {
    id: 3,
    titleHighlight: "Deal Summary Agent",
    heading: "Close Deals Before They Slip",
    description:
      "Get real-time insights into deal health with AI-generated summaries, risk flags, and recommended next actions. Zuno AI evaluates deal progress, engagement levels, and historical patterns to guide your sales team. This helps reduce deal slippage and ensures timely follow-ups to close deals faster.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Deal Summary Agent Illustration",
  },
  {
    id: 4,
    titleHighlight: "Call Script Agent",
    heading: "Every Call, Perfectly Prepared",
    description:
      "Generate personalized call scripts based on customer profile, industry, and deal stage. Zuno AI provides structured talking points and conversation flows, helping sales reps communicate more effectively. This improves confidence, consistency, and overall call success rates across your sales team.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Call Script Agent Illustration",
  },
  {
    id: 5,
    titleHighlight: "Email Drafting Agent",
    heading: "Emails That Actually Get Replies",
    description:
      "Create context-aware email drafts instantly using deal history, contact interactions, and customer data. Zuno AI generates personalized, relevant messages for follow-ups, proposals, or outreach. This saves time, improves communication quality, and ensures consistent engagement with prospects.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Email Drafting Agent Illustration",
  },
  {
    id: 6,
    titleHighlight: "Sales Forecasting Agent",
    heading: "Predict Revenue with Confidence",
    description:
      'Predict revenue with AI-powered forecasting based on pipeline data, deal stages, and historical trends. Use scenario modelling and "What-If" simulations to evaluate different outcomes. This helps sales leaders make informed decisions, plan targets accurately, and improve overall revenue predictability.',
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Sales Forecasting Agent Illustration",
  },
];

// ── Customer AI features data ─────────────────────────────────────
const customerAiFeatures = [
  {
    id: "churn-prediction",
    icon: <TrendingDown size={14} />,
    title: "Churn Prediction Model",
    image: "https://picsum.photos/seed/churn1/800/450",
    content:
      "Identify at-risk customers before they leave with AI-powered churn prediction. Zuno AI analyses engagement patterns, usage behaviour, and historical data to assign risk scores and highlight contributing factors. This enables your team to take proactive action, improve retention, and reduce revenue loss.",
  },
  {
    id: "history-summariser",
    icon: <BookOpen size={14} />,
    title: "Customer History Summariser",
    image: "https://picsum.photos/seed/churn2/800/450",
    content:
      "Get a complete overview of every customer relationship in seconds. Zuno AI summarizes interactions, transactions, and engagement history into a clear, actionable view. This helps your team quickly understand context before meetings, improving communication and strengthening customer relationships.",
  },
  {
    id: "renewal-reminder",
    icon: <Bell size={14} />,
    title: "Renewal Reminder Agent",
    image: "https://picsum.photos/seed/churn3/800/450",
    content:
      "Never miss a renewal opportunity with AI-generated reminders and outreach suggestions. Zuno AI identifies upcoming renewals and recommends the best time and approach for engagement. This ensures timely follow-ups, improves renewal rates, and strengthens long-term customer retention.",
  },
  {
    id: "feedback-analyser",
    icon: <MessageSquare size={14} />,
    title: "Feedback Analyser",
    image: "https://picsum.photos/seed/churn4/800/450",
    content:
      "Turn customer feedback into actionable insights with AI-driven sentiment analysis. Zuno AI evaluates responses from surveys, reviews, and NPS to identify trends and customer sentiment. This helps your team understand customer needs better and improve products, services, and overall experience.",
  },
  {
    id: "talk-tracks",
    icon: <Mic2 size={14} />,
    title: "AI Talk Tracks",
    image: "https://picsum.photos/seed/churn5/800/450",
    content:
      "Generate intelligent conversation guides for customer meetings, reviews, and QBRs. Zuno AI provides structured talking points based on customer data and engagement history. This ensures more meaningful conversations, better preparation, and improved outcomes during key interactions.",
  },
  {
    id: "csm-engine",
    icon: <BrainCircuit size={14} />,
    title: "AI CSM Engine",
    image: "https://picsum.photos/seed/churn6/800/450",
    content:
      "Empower Customer Success Managers with proactive AI recommendations for engagement, upsell, and retention. Zuno AI continuously analyzes customer data to suggest next best actions. This helps your team stay ahead of customer needs and drive long-term growth.",
  },
];

// ── Intelligence platform tabs (ZunoAiFeature2) ──────────────────
const intelligenceTabs = [
  {
    label: "Zuno Unified Chat",
    title: "Zuno Unified Chat",
    subtitle: "Conversational Intelligence at Your Fingertips",
    desc: "Interact with your CRM using a conversational interface. Ask questions in plain English and get instant answers from your business data. Whether it's pipeline status, revenue numbers, or customer insights, Zuno AI delivers quick, accurate responses without needing reports or dashboards.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    features: [
      {
        title: "Plain English Queries",
        desc: "Ask business questions in natural language and get instant, accurate answers.",
      },
      {
        title: "Real-Time Data Access",
        desc: "Pull live pipeline, revenue, and customer data without building reports.",
      },
      {
        title: "No Dashboard Dependency",
        desc: "Get the insights you need directly through conversation.",
      },
      {
        title: "Always-On Intelligence",
        desc: "Access business data anytime through a simple, intuitive chat interface.",
      },
    ],
  },
  {
    label: "Helix Intelligence",
    title: "Helix Intelligence",
    desc: "Unlock deeper insights with advanced foresight, sentiment analysis, and portfolio intelligence. Zuno AI analyzes patterns across your business to identify trends, risks, and opportunities. This helps leadership teams make proactive, data-driven decisions and stay ahead of market changes.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    features: [
      {
        title: "Advanced Foresight",
        desc: "Predict trends and risks before they impact your business.",
      },
      {
        title: "Sentiment Analysis",
        desc: "Understand customer and market sentiment from your business data.",
      },
      {
        title: "Portfolio Intelligence",
        desc: "Analyse patterns across your entire customer and deal portfolio.",
      },
      {
        title: "Proactive Decision Support",
        desc: "Empower leadership to act before problems escalate.",
      },
    ],
  },
  {
    label: "What-If Simulator",
    title: "What-If Simulator",
    desc: "Test different business scenarios using AI-powered simulations. Evaluate how changes in pricing, pipeline, or demand can impact revenue and operations. This helps teams plan strategies with confidence and minimize risks by understanding potential outcomes before taking action.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    features: [
      {
        title: "Scenario Simulation",
        desc: "Model pricing, pipeline, and demand changes before committing.",
      },
      {
        title: "Revenue Impact Analysis",
        desc: "Understand how decisions affect revenue and operations in real time.",
      },
      {
        title: "Risk Minimisation",
        desc: "Identify potential downsides before taking strategic action.",
      },
      {
        title: "Confident Strategy Planning",
        desc: "Equip teams to plan with clarity using AI-backed predictions.",
      },
    ],
  },
  {
    label: "AI Insights Model",
    title: "AI Insights Model",
    desc: "Access continuous, AI-generated insights across all modules. Zuno AI identifies patterns, anomalies, and opportunities in your data and presents them proactively. This ensures your team always has relevant, actionable intelligence to improve performance and drive growth.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    features: [
      {
        title: "Proactive Anomaly Detection",
        desc: "Surface unusual patterns in your data before they become issues.",
      },
      {
        title: "Cross-Module Intelligence",
        desc: "Insights drawn from sales, finance, operations, and customer data together.",
      },
      {
        title: "Opportunity Identification",
        desc: "Spot growth opportunities automatically as they emerge.",
      },
      {
        title: "Actionable Recommendations",
        desc: "Deliver clear next steps, not just data points.",
      },
    ],
  },
  {
    label: "AI Audit Trail",
    title: "AI Audit Trail",
    desc: "Maintain complete transparency with a detailed log of all AI actions and recommendations. Track what decisions were made, when, and why. This ensures accountability, builds trust in AI systems, and supports compliance and internal governance.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    features: [
      {
        title: "Complete Action Logging",
        desc: "Record every AI recommendation and decision with timestamps.",
      },
      {
        title: "Accountability & Trust",
        desc: "Know exactly why the AI made each suggestion.",
      },
      {
        title: "Compliance Support",
        desc: "Meet internal governance and regulatory requirements with ease.",
      },
      {
        title: "Audit-Ready Records",
        desc: "Access a full history of AI activity at any time.",
      },
    ],
  },
  {
    label: "Business Summary",
    title: "Overall Business Summary",
    desc: "Get a unified dashboard with AI-powered summaries of your entire business. View key metrics, trends, and insights across sales, customers, finance, and operations in one place. This helps leadership teams stay aligned and make informed decisions quickly.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    features: [
      {
        title: "Unified Business Dashboard",
        desc: "See sales, finance, operations, and customers in a single view.",
      },
      {
        title: "AI-Powered Summaries",
        desc: "Get concise, intelligent summaries instead of raw data.",
      },
      {
        title: "Key Metrics at a Glance",
        desc: "Track the numbers that matter most without digging through reports.",
      },
      {
        title: "Leadership Alignment",
        desc: "Keep all teams informed and moving in the same direction.",
      },
    ],
  },
];

export default function ZunoAiFeatures() {
  return (
    <>
      <MetaComponent meta={metadata} />
      {/* <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready"> */}

      <Header4 />
      <div>
        {/* <CapabilitiesSection /> */}
        <Header4 />
        <ZunoHero
          headline="Your CRM, now —"
          subHeadline="{Intelligent} by default."
          accentWord="Intelligent"
          image={{ src: zunoImg, alt: "Zuno AI" }}
          chips={[]}
        />
        <ZunoAiBanner2 />
        <ZunoFeaturesPrivacy layout="alternate" agents={data1} />

        <CustomerAIFeaturesAi
          defaultActive="churn-prediction"
          features={customerAiFeatures}
        />
        w

        <ZunoAiFeature2
          titleHighlight="Intelligence"
          titleRest="Platform — Business-Wide Insights"
          description="Zuno AI goes beyond individual features to become a unified intelligence layer across your entire business. It connects data from sales, finance, operations, and customer success to deliver real-time insights, predictions, and recommendations — helping leaders make faster, smarter, and more confident decisions."
          tabs={intelligenceTabs}
        />

        {/* <VideoComponent />
        <ZunoCta2 />
        <ZunoCta /> */}
        {/* <CustomerAIFeaturesAi /> */}
        {/* <ZunoAiFeatureBanner1/> */}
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
