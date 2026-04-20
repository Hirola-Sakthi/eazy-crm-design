// export const menuItems = [
//   {
//     id: 1,
//     href: "/",
//     label: "Home",
//   },
//   {
//     id: 2,
//     href: "/about-us",
//     label: "About Us",
//   },
//   {
//     id: 6,
//     href: "/contact-us",
//     label: "Contact Us",
//   },
// ];


export const menuItems = [
  {
    id: 1,
    href: "/",
    label: "Home",
  },
  {
    id: 2,
    label: "Features",
    subItems: [
      {
        label: "Shell",
        subItems: [
          {
            href: "/lead-management",
            label: "Lead Management",
          },
          {
            href: "/deal-management",
            label: "Deal Management",
          },
          {
            href: "/cpq",
            label: "CPQ",
          },
          {
            href: "/contact-management",
            label: "Contact Management",
          },
           {
            href: "/account-management",
            label: "Account Management",
          },
          {
            href: "/email-campaigns",
            label: "Email Campaigns",
          },
        ],
      },
      {
        label: "Finance",
        subItems: [
          {
            href: "/sales-billing",
            label: "Sales & Billing",
          },
          {
            href: "/purchase-management",
            label: "Purchase Management",
          },
          {
            href: "/expense-management",
            label: "Expense Management",
          },
          {
            href: "/account-finance",
            label: "Accouting & Finance",
          },
           {
            href: "/dpdp-complainces",
            label: "DPDP & Complaince",
          },
        ],
      },
      {
        label: "Operate",
        subItems: [
          {
            href: "/inventory-management",
            label: "Inventory Management",
          },
          {
            href: "/contract-management",
            label: "Contract Management",
          },
          {
            href: "/e-meet",
            label: "E-Meet",
          },
          {
            href: "/electronic-signatures",
            label: "Electronic Signatures",
          },
           {
            href: "/docs-management",
            label: "Document Management",
          },
          {
            href: "/tasks-goals",
            label: "Tasks & Goals",
          },
          {
            href: "/tickets-support",
            label: "Tickets & Support",
          },
          {
            href: "/automation",
            label: "Automation",
          },
        ],
      },
      {
        label: "Retain",
        subItems: [
          {
            href: "/customer-success",
            label: "Customer Success",
          },
          {
            href: "/churn-prediction",
            label: "Churn Prediction",
          },
          {
            href: "/forms-&-landing-pages",
            label: "Forms & Landing Pages",
          },
          {
            href: "/campaign-management",
            label: "Campaign Management",
          },
        ],
      },
      {
        label: "Grow",
        subItems: [
          {
            href: "/zuno-ai-features",
            label: "Zuno AI Agents",
          },
          {
            href: "/zuno-report-analysis",
            label: "Reporting & Analytics",
          },
          {
            href: "/zuno-integrations",
            label: "Integrations",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    label: "Resources",
    subItems: [
      {
        href: "/to-do-list",
        label: "To Do List",
      },
      {
        href: "/reports",
        label: "Reports",
      },
      {
        href: "/spread-sheets",
        label: "Spreadsheets",
      },
      {
        href: "/collaboration",
        label: "Collaboration",
      },
  
    ],
  },
  {
    id: 4,
    label: "Learn",
    subItems: [
      {
        href: "/blog",
        label: "Blog",
      },
      {
        href: "/news-letter",
        label: "Newsletter",
      },
      {
        href: "/video-tutorials",
        label: "Video Tutorials",
      },
      {
        href: "/we-are-hiring",
        label: "We're hiring",
      },
       {
        href: "/help-center",
        label: "Help Center",
      },
  
    ],
  },
];
export const pagesData = [
  {
    id: 1,
    header: "Main Pages",
    items: [
      {
        href: "/",
        label: "Home 01",
      },
      {
        href: "/home-2",
        label: "Home 02",
      },
      {
        href: "/home-3",
        label: "Home 03",
      },
      {
        href: "/home-4",
        label: "Home 04",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/home-5",
        label: "Home 05",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/home-6",
        label: "Home 06",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/rtl",
        label: "Home RTL",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "#",
        label: "Home 07",
        badge: {
          text: "Soon",
          className: "text-gray-400",
        },
      },
      {
        href: "#",
        label: "Home 08",
        badge: {
          text: "Soon",
          className: "text-gray-400",
        },
      },
      {
        href: "#",
        label: "Home 09",
        badge: {
          text: "Soon",
          className: "text-gray-400",
        },
      },
      {
        href: "#",
        label: "Home 10",
        badge: {
          text: "Soon",
          className: "text-gray-400",
        },
      },
    ],
  },
  {
    id: 2,
    header: "Inner Pages",
    items: [
      {
        href: "/page-features",
        label: "Features",
      },
      {
        href: "/page-pricing",
        label: "Pricing",
      },
      {
        href: "/page-integrations",
        label: "Integrations",
      },
      {
        href: "/about-us",
        label: "About",
      },
      {
        href: "/page-career",
        label: "Career",
      },
      {
        href: "/page-team",
        label: "Team",
        badge: {
          text: "New",
          className: "text-primary",
        },
      },
      {
        href: "/page-career-detail/2",
        label: "Job details",
      },
      {
        href: "/about-us",
        label: "Contact",
      },
      {
        href: "/page-contact-2",
        label: "Contact v2",
      },
      {
        href: "#",
        label: "Services",
        badge: {
          text: "Soon",
          className: "text-gray-400",
        },
      },
    ],
  },
  {
    id: 3,
    header: "CMS Pages",
    items: [
      {
        href: "/blog",
        label: "Modern",
      },
      {
        href: "/blog-classic",
        label: "Classic",
      },
      {
        href: "/blog-2cols",
        label: "Grid 2 cols",
      },
      {
        href: "/blog-3cols",
        label: "Grid 3 cols",
      },
      {
        href: "/blog-4cols",
        label: "Grid 4 cols",
      },
      {
        href: "/blog-category/Stratgy",
        label: "Category",
      },
      {
        href: "/blog-author/Amir Khan",
        label: "Author",
      },
      {
        href: "/blog-details/1",
        label: "Blog single",
      },
      {
        href: "/blog-details-2/2",
        label: "Blog single v2",
      },
      {
        href: "/blog-details-3/2",
        label: "Blog single v3",
      },
    ],
  },
  {
    id: 4,
    header: "Shop Pages",
    items: [
      {
        href: "/shop",
        label: "Grid 4 cols",
      },
      {
        href: "/shop-3",
        label: "Grid 3 cols",
      },
      {
        href: "/shop-2",
        label: "Grid 2 cols",
      },
      {
        href: "/shop-sidebar",
        label: "Grid with sidebar",
      },
      {
        href: "/shop-product-detail-2/2",
        label: "Product detail",
      },
      {
        href: "/shop-cart",
        label: "Cart",
      },
      {
        href: "/shop-cart-2",
        label: "Cart v2",
      },
      {
        href: "/shop-checkout",
        label: "Checkout",
      },
      {
        href: "/shop-checkout-2",
        label: "Checkout v2",
      },
      {
        href: "/shop-order",
        label: "Order confirmation",
      },
    ],
  },
  {
    id: 5,
    header: "Other pages",
    items: [
      {
        href: "/sign-in",
        label: "Sign in",
      },
      {
        href: "/sign-in-2",
        label: "Sign in v2",
      },
      {
        href: "/sign-up",
        label: "Sign up",
      },
      {
        href: "/sign-up-2",
        label: "Sign up v2",
      },
      {
        href: "/reset-password",
        label: "Reset password",
      },
      {
        href: "/reset-password-2",
        label: "Reset password v2",
      },
      {
        href: "/page-not-found",
        label: "404",
      },
      {
        href: "/coming-soon",
        label: "Coming Soon",
      },
      {
        href: "/terms-and-conditions",
        label: "Terms of service",
      },
      {
        href: "/privacy-policy",
        label: "Privacy policy",
      },
    ],
  },
];

export const navItems = [
  { href: "#overview", label: "Overview", active: true },
  { href: "#features", label: "Features" },
  { href: "#how_it_works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#clients_feedback", label: "Reviews" },
  { href: "#insights", label: "Insights" },
];

export const mainPages = [
  {
    href: "/",
    alt: "Home - 01",
    src: "/assets/images/demos/screenshots/index.jpg",
    title: "Home 1",
  },
  {
    href: "/home-2",
    alt: "Home - 02",
    src: "/assets/images/demos/screenshots/index-2.jpg",
    title: "Home 2",
  },
  {
    href: "/home-3",
    alt: "Home - 03",
    src: "/assets/images/demos/screenshots/index-3.jpg",
    title: "Home 3",
  },
  {
    href: "/home-4",
    alt: "Home - 04",
    src: "/assets/images/demos/screenshots/index-4.jpg",
    title: "Home 4",
  },
  {
    href: "/page-features",
    alt: "Features",
    src: "/assets/images/demos/screenshots/page-features.jpg",
    title: "Features",
  },
  {
    href: "/page-pricing",
    alt: "Pricing",
    src: "/assets/images/demos/screenshots/page-pricing.jpg",
    title: "Pricing",
  },
  {
    href: "/page-integrations",
    alt: "Integrations",
    src: "/assets/images/demos/screenshots/page-integrations.jpg",
    title: "Integrations",
  },
  {
    href: "/about-us",
    alt: "About",
    src: "/assets/images/demos/screenshots/page-about.jpg",
    title: "About",
  },
];

export const othermenuItems = [
  { href: "/page-career", icon: "unicon-wikis", title: "Career" },
  { href: "/page-career-detail/2", icon: "unicon-wikis", title: "Job details" },
  { href: "/contact-us", icon: "unicon-wikis", title: "Contact" },
  { href: "/page-contact-2", icon: "unicon-wikis", title: "Contact v2" },
  { href: "/blog", icon: "unicon-course", title: "Blog" },
  { href: "/blog-details/1", icon: "unicon-course", title: "Blog details" },
  {
    href: "/blog-details-2/2",
    icon: "unicon-course",
    title: "Blog details v2",
  },
  {
    href: "/blog-details-3/2",
    icon: "unicon-course",
    title: "Blog details v3",
  },
  { href: "/home-2", icon: "unicon-unlocked", title: "Sign up" },
  { href: "/home-3", icon: "unicon-unlocked", title: "Sign in" },
  { href: "/home-4", icon: "unicon-unlocked", title: "Reset Password" },
  { href: "/shop", icon: "unicon-shopping-cart", title: "Shop" },
  { href: "/shop-cart", icon: "unicon-shopping-cart", title: "Cart" },
  { href: "/shop-checkout", icon: "unicon-shopping-cart", title: "Checkout" },
  {
    href: "/shop-product-detail/2",
    icon: "unicon-shopping-cart",
    title: "Product detail",
  },
  {
    href: "/shop-order",
    icon: "unicon-shopping-cart",
    title: "Order confirmation",
  },
];
export const icons = [
  { href: "https://www.linkedin.com/company/the-eazy/", iconClass: "unicon-logo-linkedin icon-2" },
  { href: "https://www.facebook.com/theeazyofficial/", iconClass: "unicon-logo-facebook icon-2" },
  { href: "https://x.com/theeazyofficial", iconClass: "unicon-logo-x-filled icon-2" },
  { href: "https://www.instagram.com/theeazyofficial/", iconClass: "unicon-logo-instagram icon-2" },
  { href: "https://www.youtube.com/@officialtheeazy", iconClass: "unicon-logo-youtube icon-2" },
  { href: "https://www.pinterest.com/theeazyofficial/", iconClass: "unicon-logo-pinterest icon-2" },
];
export const features = [
  {
    id: 1,
    iconClass: "unicon-email",
    title: "Email Template Builder",
    description: "Design personalized emails that convert",
  },
  {
    id: 2,
    iconClass: "unicon-blog",
    title: "Landing Page Builder",
    description: "Deliver the right message to the right user",
  },
  {
    id: 3,
    iconClass: "unicon-increase-level",
    title: "Reporting & analytics",
    description: "Track sales & campaign performance",
  },
  {
    id: 4,
    iconClass: "unicon-magic-wand-filled",
    title: "AI-Powered Tools",
    description: "Say hello to your AI growth assistant",
  },
  {
    id: 5,
    iconClass: "unicon-store",
    title: "E-commerce and retail",
    description: "Amplify the conversation across multiple channels",
  },
  {
    id: 6,
    iconClass: "unicon-shopping-catalog",
    title: "See all products",
    description: "See all our product and services offerings",
  },
];
export const homeLinks = [
  {
    id: 1,
    href: "/",
    imgAlt: "Home - 01",
    imgSrc: "/assets/images/demos/screenshots/index.jpg",
    label: "SaaS",
  },
  {
    id: 2,
    href: "/home-2",
    imgAlt: "Home - 02",
    imgSrc: "/assets/images/demos/screenshots/index-2.jpg",
    label: "Startup",
  },
  {
    id: 3,
    href: "/home-3",
    imgAlt: "Home - 03",
    imgSrc: "/assets/images/demos/screenshots/index-3.jpg",
    label: "Software",
  },
  {
    id: 4,
    href: "/home-4",
    imgAlt: "Home - 04",
    imgSrc: "/assets/images/demos/screenshots/index-4.jpg",
    label: "Mobile Apps",
  },
  {
    id: 5,
    href: "/home-5",
    imgAlt: "Home - 05",
    imgSrc: "/assets/images/demos/screenshots/index-5.jpg",
    label: "Digital Agency",
  },
];
export const links = [
  {
    id: 1,
    href: "/page-career",
    label: "Hire an Expert",
    isInternal: true,
  },
  {
    id: 2,
    href: "#",
    label: "Customer stories",
    isInternal: false,
  },
  {
    id: 3,
    href: "#",
    label: "Ressources",
    isInternal: false,
  },
  {
    id: 4,
    href: "/blog",
    label: "Blog",
    isInternal: true,
  },
  {
    id: 5,
    href: "/page-career",
    label: "Career",
    isInternal: true,
  },
  {
    id: 6,
    href: "/page-team",
    label: "Team",
    isInternal: true,
  },
  {
    id: 7,
    href: "/contact-us",
    label: "Get in touch",
    isInternal: true,
  },
];
