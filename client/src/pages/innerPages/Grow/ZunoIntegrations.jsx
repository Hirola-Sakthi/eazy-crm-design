import Header4 from "@/components/headers/Header4";
import Footer1 from "@/components/footers/Footer1";
import MetaComponent from "@/components/common/MetaComponent";
import ZunoIntigrationsBanner from "@/components/innerpages/features/ZunoIntigrationsBanner";
import ZunoIntegrationsHeading from "@/components/innerpages/features/ZunoIntegrationsHeading";
import GlobalSliderFeature from "@/components/innerpages/features/GlobalSliderFeature";
import {
  Linkedin,
  Globe,
  Video,
  Calendar,
  Facebook,
  BarChart2,
  ShoppingCart,
  ShoppingBag,
  HardDrive,
  Cloud,
  Archive,
  RefreshCw,
  Eye,
  Users,
  AlertCircle,
} from "lucide-react";
import WhyIntegrationsMatterOne from "@/components/ReusableComponents/WhyIntegrationsMatterOne";

const metadata = {
  title: "AI CRM Software India — Zuno AI Agents | The Eazy CRM",
  description:
    "Meet Zuno AI — 15+ specialised AI agents for sales, customer success, finance, and operations. Built into The Eazy CRM. No third-party AI tools needed.",
};

// ── Integrations banner data ──────────────────────────────────────
const integrationsBannerData = {
  titleHighlight: "Seamless Integrations",
  titleRest: "Connect Everything, Effortlessly",
  description:
    "Your business doesn't run on a single tool — and your CRM shouldn't either. The Eazy CRM integrates with your entire tech stack, connecting marketing, sales, support, finance, and operations into one unified system.",
  primaryBtnText: "Signup for free",
  secondaryBtnText: "Request demo",
  dashboardImage: "/assets/images/common/one-platform-main-img.webp",
  dashboardAlt: "Integrations Dashboard",
  leftStripImage: "/assets/images/common/one-platform-main-left-img.webp",
  rightStripImage: "/assets/images/common/one-platform-main-right-img.webp",
};

// global slide features

const communicationItems = [
  {
    icon: <Linkedin />,
    title: "LinkedIn Integration",
    desc: "Empower your sales team to capture and engage prospects directly from LinkedIn. Import leads, sync profile data, and manage tokens securely — reducing manual effort and accelerating outreach.",
    image: "/assets/images/common/sales-order-main-img.png",
  },
  {
    icon: <Globe />,
    title: "Google Workspace",
    desc: "Bring your entire Google ecosystem into your CRM. Sync emails, calendars, meetings, contacts, documents, forms, and analytics — ensuring seamless communication and collaboration across teams.",
    image: "/assets/images/common/encrypted-card-image-2.png",
  },
  {
    icon: <Video />,
    title: "Zoom",
    desc: "Schedule and manage Zoom meetings directly from your CRM while automatically logging interactions. Keep all customer conversations organised and accessible in one place.",
    image: "/assets/images/common/choose-privacy-img.png",
  },
  {
    icon: <Calendar />,
    title: "Calendly",
    desc: "Automatically sync appointments booked via Calendly into your CRM, eliminating scheduling gaps and ensuring every meeting is tracked.",
    image: "/assets/images/common/sales-order-main-img.png",
  },
];
const LeftContent = [
  {
    icon: <Facebook />,
    title: "Meta/Facebook",
    desc: "Capture leads instantly from Facebook Lead Ads using webhooks and track campaign performance without leaving your CRM.",
    image: "/assets/images/common/sales-order-main-img.png",
  },
  {
    icon: <BarChart2 />,
    title: "Google Ads & Analytics",
    desc: "Track conversions, analyse traffic, and measure campaign ROI with integrated Google Ads and Analytics data — helping you optimise marketing performance.",
    image: "/assets/images/common/encrypted-card-image-2.png",
  },
  {
    icon: <ShoppingCart />,
    title: "WooCommerce",
    desc: "Sync products, customers, and orders from your WooCommerce store into your CRM for a complete view of your sales pipeline and customer activity.",
    image: "/assets/images/common/choose-privacy-img.png",
  },
  {
    icon: <ShoppingBag />,
    title: "Shopify",
    desc: "Integrate Shopify to track orders, manage customer data, and analyse revenue trends — enabling smarter sales and marketing decisions.",
    image: "/assets/images/common/sales-order-main-img.png",
  },
];

const RightContent1 = [
  {
    icon: <HardDrive />,
    title: "Google Drive",
    desc: "Store, access, and share files directly within your CRM, ensuring documents are always organised and accessible.",
    image: "/assets/images/common/sales-order-main-img.png",
  },
  {
    icon: <Cloud />,
    title: "Dropbox",
    desc: "Sync and manage files securely, allowing teams to collaborate efficiently without losing track of documents.",
    image: "/assets/images/common/encrypted-card-image-2.png",
  },
  {
    icon: <Archive />,
    title: "Box",
    desc: "Enable secure, enterprise-grade file storage with advanced access control and collaboration features.",
    image: "/assets/images/common/choose-privacy-img.png",
  },
];

// whyIntegration matters section

const whyCards = [
  {
    icon: <RefreshCw size={22} />,
    title: "Real-time Sync",
    desc: "Real-time data synchronization across all systems keeps your entire workflow aligned and accurate.",
  },
  {
    icon: <AlertCircle size={22} />,
    title: "Fewer Errors",
    desc: "Reduced manual work and operational errors mean your team spends less time fixing and more time growing.",
  },
  {
    icon: <Users size={22} />,
    title: "Team Collaboration",
    desc: "Improved collaboration between teams with shared data and unified processes across your organization.",
  },
  {
    icon: <Eye size={22} />,
    title: "Full Visibility",
    desc: "Complete visibility across business processes and faster, data-driven decision-making at every level.",
  },
];

export default function ZunoIntigrations() {
  const whyImage =
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c";
  const whySubtitle =
    "Disconnected tools create silos, slow down teams, and lead to inconsistent data. The Eazy CRM eliminates these challenges by ensuring every system works together seamlessly.";

  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <Header4 />
        <div id="wrapper" className="wrap">
          <ZunoIntigrationsBanner {...integrationsBannerData} />

          {/* <ZunoIntegrationsHeading /> */}

          <GlobalSliderFeature
            layout="image-left"
            cardVariant="icon-text"
            titleHighlight="Communication & Productivity Integrations"
            description="Connect your favourite tools directly into your CRM workflow. From LinkedIn prospecting to Google Workspace collaboration, Zoom meetings, and Calendly scheduling — every interaction is automatically captured and synced."
            items={communicationItems}
            autoPlayMs={3000}
          />

          <GlobalSliderFeature
            layout="image-right"
            cardVariant="icon-text"
            titleHighlight="Marketing &   Advertising Integrations"
            description="Connect your marketing and e-commerce platforms directly into your CRM workflow.
              From Facebook Lead Ads and Google campaign intelligence to WooCommerce and Shopify
              order sync — every interaction is automatically captured and synced, keeping your
              team aligned and your pipeline moving."
            items={LeftContent}
            autoPlayMs={3000}
          />

          <GlobalSliderFeature
            layout="image-left"
            cardVariant="icon-text"
            titleHighlight="Cloud Storage Integrations"
            description="Connect your cloud storage platforms directly into your CRM workflow.
              From Google Drive document management to Dropbox file sync and Box enterprise
              storage — every file is organised, accessible, and securely managed, keeping
              your team aligned and your documents always at hand."
            items={RightContent1}
            autoPlayMs={3000}
          />

          <WhyIntegrationsMatterOne
            titleHighlight="Integrations"
            titlePrefix="Why"
            titleSuffix="Matter"
            subtitle={whySubtitle}
            image={whyImage}
            imageAlt="Why integrations matter"
            cards={whyCards}
            layout="split"
          />

          {/* <ZunoHeadingSection />   not done */}
          {/* <WhyIntegrationsMatter /> */}
          {/* <ZunoVerticalFeature1 /> */}
          {/* <ZunoCta /> */}
          {/* <ZunoAiFeatureScroll /> */}
          {/* <ZunoSlideFeatureAi1 /> */}
          {/* <RevenueFlow /> */}
        </div>
        <Footer1 />
      </div>
    </>
  );
}
