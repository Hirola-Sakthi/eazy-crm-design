import React from "react";
import Header4 from "@/components/headers/Header4";
import Footer1 from "@/components/footers/Footer1";
import MetaComponent from "@/components/common/MetaComponent";
import VideoComponent from "@/components/homes/home-6/VideoComponent";
import SectionWithImageList from "@/components/ReusableComponents/SectionWithImageList";
import ContractManagementSection4 from "@/components/innerpages/features/ContractManagementSection4";
import ContractManagementCta1 from "@/components/innerpages/features/ContractManagementcta1";
import ContractHero from "@/components/ReusableComponents/ContractHero";
import TeamImage from "/assets/images/common/team-power-section-img.png";

import {
  UserCog,
  Building2,
  Filter,
  LayoutList,
  Tag,
  FolderOpen,
} from "lucide-react";
import ContractManagementHeader2 from "@/components/innerpages/features/ContractManagementHeader2";
import ContractManagementSection1 from "@/components/ReusableComponents/ContractManagementSection2";
import ContractManagementSection2 from "@/components/ReusableComponents/ContractManagementSection2";

const metadata = {
  title: "Contact Management Software India — 360° Contact View | The Eazy CRM",
  description:
    "Manage contacts with a complete 360° view using The Eazy CRM. Track communication, segment contacts, manage relationships, and improve engagement with powerful contact management software.",
};

const section1Data = [
  {
    title: "Build a 360° Contact View",
    titleBrand: "Across Your Business",
    description:
      "Every contact in The Eazy CRM comes with a complete profile — including personal details, company association, communication history, and activity timeline. This ensures your team can understand customer relationships instantly, personalize every interaction, and collaborate without confusion.",
    features: [
      {
        strong: "Understand customer relationships instantly",
        text: "with a full history of interactions and touchpoints in one place.",
      },
      {
        strong: "Personalize every interaction",
        text: "using complete contact profiles with company associations and communication history.",
      },
      {
        strong: "Collaborate without confusion",
        text: "— shared activity timelines keep every team member aligned on each contact.",
      },
    ],
    imageSrc: TeamImage,
    imageAlt: "360 Contact View",
    bgColor: "#ffffff",
    gradientFrom: "#2a2a72",
    gradientTo: "#1338be",
    iconColor: "#1338fe",
  },
];
export const section2Data = {
  layout: "all-left",
  index: 0,
  title: "Build a 360° Contact View",
  titleBrand: "Across Your Business",
  description: "Every contact in The Eazy CRM comes with a complete profile...",
  features: [
    {
      strong: "Understand customer relationships instantly",
      text: "with a full history of interactions.",
    },
    {
      strong: "Personalize every interaction",
      text: "using complete contact profiles.",
    },
    {
      strong: "Collaborate without confusion",
      text: "with shared activity timelines.",
    },
  ],
  imageSrc: TeamImage,
  imageAlt: "360 Contact View",
  bgColor: "#ffffff",
  gradientFrom: "#2a2a72",
  gradientTo: "#1338be",
  iconColor: "#1338fe",
};

const contactItems = [
  {
    mini: "Contact CRUD",
    icon: <UserCog size={36} />,
    title: "Manage the Complete Contact Lifecycle",
    desc: "Create, update, and manage every contact with full lifecycle control. Store key details like name, email, phone, role, department, and social profiles in one structured system.",
  },
  {
    mini: "Account Linking",
    icon: <Building2 size={36} />,
    title: "Connect Contacts to Their Organizations",
    desc: "Link every contact to an account to maintain a clear organizational hierarchy. Track interactions, deals, and revenue at both contact and account levels.",
  },
  {
    mini: "Contact Segmentation",
    icon: <Filter size={36} />,
    title: "Organize Contacts for Smarter Engagement",
    desc: "Segment contacts dynamically using filters like industry, location, tags, and behaviour for targeted campaigns and better engagement.",
  },
  {
    mini: "Custom Fields",
    icon: <LayoutList size={36} />,
    title: "Capture Business-Specific Data",
    desc: "Extend your contact data model with custom fields tailored to your business needs for deeper insights and personalized interactions.",
  },
  {
    mini: "Tag Management",
    icon: <Tag size={36} />,
    title: "Categorize Contacts With Ease",
    desc: "Apply tags to organize and classify contacts based on categories, campaigns, or behaviours for faster access and better data organization.",
  },
  {
    mini: "File Management",
    icon: <FolderOpen size={36} />,
    title: "Keep All Contact Documents in One Place",
    desc: "Upload and manage contracts, proposals, and documents directly within each contact profile for easy access and seamless collaboration.",
  },
];

export const contractManagementSection4Data = {
 
  /* ── Layout ─────────────────────────────
     Options: "2-col" | "1-col" | "3-col"   */
  layout: "2-col",
 
  /* ── Section background color ───────── */
  sectionBg: "#ffffff",
 
  /* ── Icon for all list items ─────────
     Set to null to use default CheckCircle */
  icon: null,
  // icon: <ShieldCheck size={22} color="#1338fe" />,  ← custom icon example
 
  /* ── Blocks ─────────────────────────── */
  blocks: [
    {
      title: "Why Businesses Choose The Eazy CRM",
      items: [
        "Complete 360° contact visibility",
        "Centralized communication and activity tracking",
        "Advanced segmentation and tagging",
        "Seamless integration with deals and accounts",
      ],
      alt: false, // white card
    },
    {
      title: "What Makes The Eazy CRM Different",
      items: [
        "Unified contact + deal + account management",
        "Real-time activity tracking across all touchpoints",
        "Flexible data model with custom fields",
        "Built for growing teams and scalable workflows",
      ],
      alt: true, // blue card
    },
  ],
};

export default function ContractsManagement() {
  return (
    <>
      <MetaComponent meta={metadata} />
      <div className="page-wrapper uni-body panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200 overflow-x-hidden bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl dom-ready">
        <Header4 />
        <div id="wrapper" className="wrap">
          <ContractHero
            title="Never Miss a"
            highlight="Contract Deadline"
            titleSuffix="Again with"
            rotatingWords={[
              "Obligation Tracking",
              "Milestone Management",
              "Deadline Alerts",
              "Amendment History",
              "Contract Renewals",
            ]}
            rotateDuration={2500}
            rotateColor="rgb(19, 56, 190)"
            subtitle="Contracts buried in email threads and shared drives create expensive blind spots — missed renewals, breached obligations, and compliance gaps. The Eazy CRM's Contract Lifecycle Management module centralises every contract, tracks every obligation, and sends automated deadline alerts — so your legal and sales teams always stay ahead."
            highlightBg="bg-secondary"
            highlightText="text-primary"
          />
          <SectionWithImageList {...section2Data} />
          <ContractManagementSection4 {...contractManagementSection4Data} />
             

          {/* <ContractManagementSection4 /> */}

          {/* <ContractManagementHeader1 />
          <ContractManagementHeader2 /> */}
          {/* <ContractManagementSection1 />
          <ContractManagementSection2 />
          <ContractManagementSection4 />
          <VideoComponent />
          <ContractManagementCta1 /> */}
        </div>
        <Footer1 />
      </div>
    </>
  );
}
