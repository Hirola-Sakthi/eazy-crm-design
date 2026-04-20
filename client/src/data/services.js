export const services = [
  "Service-based Business",
  "Marketing Automation",
  "Project Management Software",
  "Cloud-Based Solutions",
  "Start-ups",
  "Developers",
];

export const serviceLinks = [
  {
    id: 1,
    label: "Sell",
    href: "#",
    isInternal: false,
    key: "service_based",
  },
  {
    id: 2,
    label: "Finance",
    href: "#",
    isInternal: false,
    key: "marketing_automation",
  },
  {
    id: 3,
    label: "Operate",
    href: "#",
    isInternal: false,
    key: "project_management",
  },
  {
    id: 4,
    label: "Retain",
    href: "#",
    isInternal: false,
    key: "cloud_solutions",
  },
  {
    id: 5,
    label: "Grow",
    href: "#",
    isInternal: false,
    key: "startups",
  },
];

export const slidesData = [
  {
    quote:
      "We replaced four tools with The Eazy CRM. Our sales team now has complete visibility from lead to delivery. Pipeline forecasting alone saved us two days of manual reporting every month.",
    name: "Rajesh Nair",
    title: "Sales Head, Precision Parts Manufacturing, Pune",
  },
  {
    quote:
      "The GST billing and accounting integration is seamless. Our finance team stopped chasing the sales team for invoice data — it all flows automatically. Audit prep went from days to hours.",
    name: "Priya Mehta",
    title: "CFO, CloudStack SaaS, Bangalore",
  },
  {
    quote:
      "Inventory batch tracking and FEFO enforcement alone justified the switch. We stopped losing money on expired stock and our order fulfillment accuracy went above 98%.",
    name: "Suresh Kumar",
    title: "Operations Manager, FastTrack Distributors, Hyderabad",
  },
];

export const serviceFeaturesMap = {
  service_based: {
    mainTitle: "SELL  —  Close More Deals, Faster",
    features: [
      {
        iconClass: "unicon-document",
        title: "Lead Management",
        description:
          "Capture every lead, score with AI, and convert in one click using Zuno AI.",
        link: "/lead-management",
      },
      {
        iconClass: "unicon-document",
        title: "Deal Management",
        description:
          "Visual Kanban pipeline with revenue forecasting and zero spreadsheets.",
        link: "/deal-management",
      },
      {
        iconClass: "unicon-document",
        title: "CPQ",
        description:
          "Configure products, apply dynamic pricing, and generate quotes in minutes.",
        link: "/cpq",
      },
      {
        iconClass: "unicon-document",
        title: "Contact Management",
        description:
          "360° contact profiles with activity timelines and smart search.",
        link: "/contact-management",

      },
      {
        iconClass: "unicon-document",
        title: "Account Management",
        description:
          "Manage org hierarchies, relationship maps, and revenue per account.",
        link: "/account-management",

      },
      {
        iconClass: "unicon-document",
        title: "Email Campaigns",
        description:
          "Run drip sequences, A/B testing, and UTM tracking inside your CRM.",
        link: "/email-campaigns",

      },
    ],
  },
  /// sell

  marketing_automation: {
    mainTitle: "FINANCE  —  Invoice, Collect & Reconcile",
    features: [
      {
        iconClass: "unicon-document",
        title: "Sales & Billing",
        description:
          "GST invoices, credit notes, and recurring billing — no separate software required.",
        link: "/sales-billing",
      },
      {
        iconClass: "unicon-document",
        title: "Purchase Management",
        description:
          "Manage POs, vendor ledgers, and three-way matching in one place.",
        link: "/purchase-management",
      },

      {
        iconClass: "unicon-document",
        title: "Expense Management",
        description:
          "Receipt OCR, multi-level approvals, and budget monitoring powered by Zuno AI.",
        link: "/expense-management",
      },
      {
        iconClass: "unicon-document",
        title: "Accounting & Finance",
        description:
          "Double-entry accounting with bank reconciliation, P&L, and balance sheets.",
        link: "/account-finance",
      },
      {
        iconClass: "unicon-document",
        title: "DPDP & Compliance",
        description:
          "Built-in India DPDP and GDPR compliance for every transaction.",
        link: "/dpdp-complainces",
      },
    ],
  },

  project_management: {
    mainTitle: "OPERATE  —  Run a Tighter Business",
    features: [
      {
        iconClass: "unicon-document",
        title: "Inventory Management",
        description:
          "Batch tracking, FEFO, multi-warehouse support, and AI demand forecasting powered by Zuno AI.",
        link: "/inventory-management",
      },
      {
        iconClass: "unicon-document",
        title: "Contract Management",
        description:
          "Track contracts, obligations, and renewals — never miss a deadline.",
        link: "/contract-management",
      },
      {
        iconClass: "unicon-document",
        title: "E-Meet",
        description:
          "Built-in video meetings with AI-generated summaries. No Zoom subscription required.",
        link: "/e-meet",
      },
      {
        iconClass: "unicon-document",
        title: "Electronic Signatures",
        description: "Send and sign documents natively — no DocuSign required.",
        link: "/e-sign",
      },
      {
        iconClass: "unicon-document",
        title: "Document Management",
        description:
          "Centralized document storage with version control and PDF generation.",
        link: "/docs-management",
      },
      {
        iconClass: "unicon-document",
        title: "Tasks & Goals",
        description: "Assign tasks, set goals, and track daily team progress.",
        link: "/tasks-goals",
      },
      {
        iconClass: "unicon-document",
        title: "Tickets & Support",
        description:
          "Helpdesk, RMA management, and full support ticket tracking.",
        link: "/tickets-support",
      },
      {
        iconClass: "unicon-document",
        title: "Automation",
        description:
          "6-tier automation engine with 100+ triggers — no code required.",
        link: "/automation",
      },
    ],
  },

  cloud_solutions: {
    mainTitle: "RETAIN  —  Keep Customers for Life",
    features: [
      {
        iconClass: "unicon-document",
        title: "Customer Success",
        description:
          "Health scores, renewal tracking, success plans, and NPS surveys powered by Zuno AI.",
        link: "/customer-success",
      },
      {
        iconClass: "unicon-document",
        title: "Churn Prediction",
        description:
          "AI-driven risk scoring that flags at-risk accounts up to 45 days early using Zuno AI.",
        link: "/churn-prediction",
      },
      {
        iconClass: "unicon-document",
        title: "Forms & Landing Pages",
        description:
          "Drag-and-drop lead capture forms that feed directly into your CRM.",
        link:"/forms-&-landing-pages",
      },
      {
        iconClass: "unicon-document",
        title: "Campaign Management",
        description:
          "Run multi-channel campaigns with templates, scheduling, and version control.",
        link: "/campaign-management",
      },
    ],
  },

  startups: {
    mainTitle: "GROW  —  Intelligence Across Everything",
    features: [
      {
        iconClass: "unicon-document",
        title: "Zuno AI Agents",
        description:
          "15+ specialised AI agents for sales, operations, and customer success powered by Zuno AI.",
        link: "/zuno-ai-features",
      },
      {
        iconClass: "unicon-document",
        title: "Reporting & Analytics",
        description:
          "Real-time dashboards across every module with powerful drill-down insights.",
          link: "/zuno-report-analysis",
      },
      {
        iconClass: "unicon-document",
        title: "Integrations",
        description:
          "Native integrations with Google Workspace, WhatsApp, Shopify, Zoom, Razorpay, and 20+ more.",
          link: "/zuno-integrations",
      },
    ],
  },
};

export const featuresMenu = [
  {
    href: "/page-features",
    iconClass: "unicon-checkmark",
    title: "To-Do List",
    description: "Managing multiple software and tools for different tasks.",
  },
  {
    href: "/page-features",
    iconClass: "unicon-chart-pie",
    title: "Reports",
    description: "The latest industry reports, updates and info.",
  },
  {
    href: "/page-features",
    iconClass: "unicon-increase-level",
    title: "Spreadsheets",
    description: "Suite of tools that cover all aspects of your business.",
  },
  {
    href: "/page-features",
    iconClass: "unicon-chart-venn-diagram",
    title: "Collaboration",
    description: "Assign tasks, share files, and communicate with your team.",
  },
];
