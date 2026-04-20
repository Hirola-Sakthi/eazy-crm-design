import Header4 from "@/components/headers/Header4";

import Footer1 from "@/components/footers/Footer1";
import CpqCta from "@/components/homes/home-4/CpqCta";
import MoreFlexible from "@/components/innerpages/features/MoreFlexible";
import CpqFaq from "@/components/homes/home-6/CpqFaq";
import CpqApproveQuotes from "@/components/innerpages/features/Cpqapprovequotes ";
import Collaboration from "@/components/innerpages/features/Collaboration";
import HumanAgents from "@/components/innerpages/features/HumanAgents";
import EmailCampaignsFaq from "@/components/homes/home-6/EmailCampaignsFaq";
import CpqSectionOne from "@/components/innerpages/features/CpqSectionOne";
import CpqSectionTwo from "@/components/innerpages/features/CpqSectionTwo";
import CpqSectionThree from "@/components/innerpages/features/CpqSectionThree";
import CpqSectionFour from "@/components/innerpages/features/CpqSectionFour";
import CpqSectionFive from "@/components/innerpages/features/CpqSectionFive";
import CpqSectionSeven from "@/components/innerpages/features/CpqSectionSeven";
import CpqSectionEight from "@/components/innerpages/features/CpqSectionEight";
import CpqSectionNine from "@/components/innerpages/features/CpqSectionNine";
import CpqSectionTen from "@/components/innerpages/features/CpqSectionTen";
import CpqSectionEleven from "@/components/innerpages/features/CpqSectionEleven";
import CpqSectionFifteen from "@/components/innerpages/features/CpqSectionFifteen";
import CpqSectionSixteen from "@/components/innerpages/features/CpqSectionSixteen";
import EmailCampaignThree from "@/components/innerpages/features/EmailCampaign/EmailCampaignThree";
import EmailCampaignFive from "@/components/innerpages/features/EmailCampaign/EmailCampaignFive";
import EmailCampaignSeven from "@/components/innerpages/features/EmailCampaign/EmailCampaignSeven";
import VideoComponent from "@/components/ReusableComponents/VideoComponent";
import Brands from "@/components/ReusableComponents/Brands";
import Cta2 from "@/components/ReusableComponents/Cta2";
import DealPipelineOverview from "@/components/ReusableComponents/DealPipelineOverview";
import TeamImage from "/assets/images/common/team-power-section-img.png";
import FeatureTabsScroll from "@/components/ReusableComponents/FeatureTabsScroll";
import BusinessSolutionsOverview from "@/components/ReusableComponents/BusinessSolutionsOverview";
import { Cloud, MonitorCog, RefreshCw, ShieldCheck } from "lucide-react";
import bannerImage from "/assets/images/common/training-system-main-img.png";
import CommonBannerOne from "@/components/ReusableComponents/CommonBannerOne";

const metadata = {
  title:
    "Career || Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Eazy - Full-featured, professional-looking software, saas and startup reactjs template.",
};
export default function EmailCampaigns() {
  return (
    <>
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <Header4 />
        <div id="wrapper" className="wrap">
          {/* <EmailCampaignOne /> */}
          <CommonBannerOne
            // showTopPill
            // topPillText="Deal Management"
            titleHighlight="Rise ,"
            title="is the online training system"
            description="It’s an all-in-one system that makes training easy to create, enjoyable to take, and simple to manage."
            primaryButton={{
              show: true,
              text: "Contact Us",
              showArrow: false,
            }}
            // showPlayButton
            // playButtonIcon={PlayIcon}
            // showTextButton
            showGuaranteeText
            // guaranteeText="No credit card required · Free demo available"
            bannerImage={bannerImage}
            imageStyle="style3"
          />
          <DealPipelineOverview
            reverse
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
          <EmailCampaignThree />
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

          <EmailCampaignFive />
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
          <EmailCampaignSeven />

          {/* <CpqSectionThree />
          <CpqSectionFour />
          <CpqSectionFive />
          <CpqSectionSeven />
          <CpqSectionEight />
          <CpqSectionNine />
          <CpqSectionTen />
          <CpqSectionEleven />
          <CpqSectionTwelve />
          <CpqSectionFourteen />
          <CpqSectionFifteen/>
          <CpqSectionSixteen/>
          <CpqSectionThree />
          <CpqSectionTwo /> */}

          <EmailCampaignsFaq />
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
