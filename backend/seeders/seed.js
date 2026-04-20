const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config({ path: '../.env' });

// Import models
const FAQ = require('../models/faq.model');
const Product = require('../models/product.model');
const Testimonial = require('../models/testimonial.model');
const TeamMember = require('../models/team.model');
const Feature = require('../models/feature.model');
const PricingPlan = require('../models/pricing.model');
const Integration = require('../models/integration.model');
const { FooterSection, SocialLink, FooterSettings } = require('../models/footer.model');
const SiteSection = require('../models/siteSection.model');
const Hero = require('../models/hero.model');

// FAQs data
const faqsData = [
  {
    question: "Do I need to know about how to code?",
    answer: "Yes, you need to have a fair amount of knowledge in dealing with HTML/CSS as well as JavaScript in order to be able to use Eazy.",
    category: "general",
    order: 0,
    isActive: true,
    expanded: true
  },
  {
    question: "Can I use it for commercial projects?",
    answer: "Feel free to do so. Eazy does exist to evolve every commercial project. You can also use it to build stunning websites for your own clients (we won't breathe a word).",
    category: "general",
    order: 1,
    isActive: true,
    expanded: false
  },
  {
    question: "Can I use it for multiple projects?",
    answer: "Definitely! Please use it however you like; we don't limit it.",
    category: "general",
    order: 2,
    isActive: true,
    expanded: false
  },
  {
    question: "Can I use this to create and sell a product?",
    answer: "Do not ever consider doing it.",
    category: "general",
    order: 3,
    isActive: true,
    expanded: false
  },
  {
    question: "What is your refund policy?",
    answer: "We understand the importance of customer satisfaction and we strive to provide the best products and services. However, please note that due to the nature of our products and services, we do not offer refunds after a purchase has been made.",
    category: "general",
    order: 4,
    isActive: true,
    expanded: false
  }
];

// Products data
const productsData = [
  { name: "Elegant Watch", image: "/assets/images/common/products/img-01.jpg", discount: "51%", oldPrice: 99, price: 49, rating: 5, order: 0 },
  { name: "Hemp Seed", image: "/assets/images/common/products/img-02.jpg", discount: null, oldPrice: null, price: 49, rating: 4, order: 1 },
  { name: "White Classic Watch", image: "/assets/images/common/products/img-03.jpg", discount: "67%", oldPrice: 89, price: 29, rating: 5, order: 2 },
  { name: "Stylish Starbucks", image: "/assets/images/common/products/img-04.jpg", discount: null, oldPrice: null, price: 20, rating: 5, order: 3 },
  { name: "Black AirTag", image: "/assets/images/common/products/img-05.jpg", discount: null, oldPrice: null, price: 74, rating: 3, order: 4 },
  { name: "Modern Headsets", image: "/assets/images/common/products/img-06.jpg", discount: null, oldPrice: null, price: 24, rating: 5, order: 5 },
  { name: "Laptop Cover", image: "/assets/images/common/products/img-07.jpg", discount: "70%", oldPrice: 80, price: 24, rating: 5, order: 6 },
  { name: "Disney Toys", image: "/assets/images/common/products/img-08.jpg", discount: "75%", oldPrice: 20, price: 5, rating: 4, order: 7 },
  { name: "Screen Axe", image: "/assets/images/common/products/img-09.jpg", discount: "50%", oldPrice: 38, price: 19, rating: 4, order: 8 },
  { name: "Airpods Pro", image: "/assets/images/common/products/img-10.jpg", discount: "30%", oldPrice: 70, price: 49, rating: 5, order: 9 },
  { name: "USB Cable", image: "/assets/images/common/products/img-11.jpg", discount: "80%", oldPrice: 5, price: 1, rating: 1, order: 10 },
  { name: "Stylish Decoration", image: "/assets/images/common/products/img-12.jpg", discount: null, oldPrice: null, price: 120, rating: 4, order: 11 },
  { name: "Elegant Tree", image: "/assets/images/common/products/img-13.jpg", discount: "50%", oldPrice: 50, price: 25, rating: 0, order: 12 },
  { name: "Classic Printer", image: "/assets/images/common/products/img-14.jpg", discount: null, oldPrice: null, price: 49, rating: 5, order: 13 },
  { name: "Sportive Shoes", image: "/assets/images/common/products/img-15.jpg", discount: "20%", oldPrice: 100, price: 80, rating: 5, order: 14 },
  { name: "Old School Camera", image: "/assets/images/common/products/img-16.jpg", discount: null, oldPrice: null, price: 99, rating: 4, order: 15 }
];

// Testimonials data
const testimonialsData = [
  {
    name: "Mark Zellers",
    position: "CEO, Co-Founder",
    company: "Eazy",
    quote: "We're looking for people who share our vision! Most of our time used to be taken up by alternate administrative work whereas now we can focus on building out to help our employees.",
    avatarImage: "/assets/images/avatars/01.png",
    rating: 5,
    order: 0
  },
  {
    name: "Natalia Larsson",
    position: "Director of Sales",
    company: "Eazy",
    quote: "This powerful tool eliminates the need to leave Salesforce to get things done as I can create a custom proposal with dynamic pricing tables, and get approval from my boss all within 36 minutes.",
    avatarImage: "/assets/images/avatars/04.png",
    rating: 5,
    order: 1
  },
  {
    name: "Sarah Edrissi",
    position: "Lead Marketing",
    company: "Eazy",
    quote: "We are based in Europe and the latest Data Protection Regulation forces us to look for service suppliers that comply with this regulation and as we look to create our website and this builder just outstanding!",
    avatarImage: "/assets/images/avatars/03.png",
    rating: 5,
    order: 2
  },
  {
    name: "Anna Yon",
    position: "Senior UI/UX Designer",
    company: "Eazy",
    quote: "We're looking for people who share our vision! Most of our time used to be taken up by alternate administrative work whereas now we can focus on building out to help our employees.",
    avatarImage: "/assets/images/avatars/08.png",
    rating: 5,
    order: 3
  }
];

// Team members data
const teamData = [
  { name: "Mark Zellers", position: "Founder & CEO", image: "/assets/images/template/team-01.jpg", department: "Leadership", order: 0 },
  { name: "John Zellers", position: "Co-Founder", image: "/assets/images/template/team-02.jpg", department: "Leadership", order: 1 },
  { name: "Kim Yun Son", position: "Engineering Manager", image: "/assets/images/template/team-03.jpg", department: "Engineering", order: 2 },
  { name: "André Garcia", position: "Product Manager", image: "/assets/images/template/team-04.jpg", department: "Product", order: 3 },
  { name: "Peter Lary", position: "UX Researcher", image: "/assets/images/template/team-05.jpg", department: "Design", order: 4 },
  { name: "Henry Matt", position: "Customer Success", image: "/assets/images/template/team-06.jpg", department: "Support", order: 5 },
  { name: "Natalia", position: "Lead of Fun", image: "/assets/images/template/team-07.jpg", department: "Culture", order: 6 },
  { name: "Larry", position: "Director of Joy", image: "/assets/images/template/team-08.jpg", department: "Culture", order: 7 }
];

// Features data
const featuresData = [
  {
    title: "Make an impact",
    description: "We're building something big. Something that has the power to change the trajectory of any sized business for the better.",
    icon: "/assets/images/template/icon-diamond.svg",
    iconType: "image",
    section: "values",
    order: 0
  },
  {
    title: "Learn",
    description: "Teams are masters of their craft though we're all experts in our respective fields, we always make time to expand our minds.",
    icon: "/assets/images/template/icon-trophy.svg",
    iconType: "image",
    section: "values",
    order: 1
  },
  {
    title: "Empathy",
    description: "We strive to be empathetic to every customer and colleague and by doing so we provide a better experience for all.",
    icon: "/assets/images/template/icon-crown.svg",
    iconType: "image",
    section: "values",
    order: 2
  },
  {
    title: "Share tools quickly and confidently in minutes",
    description: "This powerful tool eliminates the need to leave Salesforce to get things done as I can create a custom proposal with dynamic pricing tables. You can also customize your own dynamic versions.",
    icon: "/assets/images/template/feature-01.svg",
    iconType: "image",
    section: "features",
    step: "01.",
    order: 3
  },
  {
    title: "Connect every part of your entire business",
    description: "Keep data consistent, with native CRM integrations that streamline your entire Tool workflow.",
    icon: "/assets/images/template/feature-02.svg",
    iconType: "image",
    section: "features",
    step: "02.",
    order: 4
  },
  {
    title: "Maintain compliance and control your apps",
    description: "Improve security and trust with built-in legally binding e-Signatures. Create pre-approved templates, content blocks and lock all legal information to prevent costly mistakes.",
    icon: "/assets/images/template/feature-03.svg",
    iconType: "image",
    section: "features",
    step: "03.",
    order: 5
  },
  {
    title: "Review quickly and confidently",
    description: "Get real-time access to approvals, comments and version tracking. Smart features like variables and conditional logic help you eliminate Tool errors.",
    icon: "/assets/images/template/feature-04.svg",
    iconType: "image",
    section: "features",
    step: "04.",
    order: 6
  },
  {
    title: "Proposals",
    description: "Share Tools in minutes with pre-built, customizable templates.",
    icon: "unicon-document",
    iconType: "class",
    section: "services",
    order: 7
  },
  {
    title: "Quotes",
    description: "Find out in real time when they're opened, viewed and signed.",
    icon: "unicon-model",
    iconType: "class",
    section: "services",
    order: 8
  },
  {
    title: "Contracts",
    description: "Use our native CRM integrations to pull customer data into your Tools fast.",
    icon: "unicon-task-approved",
    iconType: "class",
    section: "services",
    order: 9
  },
  {
    title: "eSignatures",
    description: "Keep your data secure with our legally-binding e-Signature software.",
    icon: "unicon-touch-interaction",
    iconType: "class",
    section: "services",
    order: 10
  }
];

// Pricing plans data
const pricingData = [
  {
    title: "Basic plan",
    description: "Billed annually.",
    price: "$49",
    currency: "USD",
    priceSuffix: "/ mo",
    features: [
      "Up to 10 individual users",
      "Basic reporting and analytics",
      "Project Management",
      "20GB individual data each user",
      "Basic chat and email support"
    ],
    buttonLabel: "Get started",
    buttonLink: "/sign-up",
    isPopular: false,
    planType: "basic",
    order: 0
  },
  {
    title: "Business plan",
    description: "Billed annually.",
    price: "$79",
    currency: "USD",
    priceSuffix: "/ mo",
    features: [
      "Access to all Basic features",
      "200+ integrations",
      "Unlimited team workspaces",
      "Approval workflows",
      "Salesforce integration"
    ],
    buttonLabel: "Start a free trial",
    buttonLink: "/sign-up",
    isPopular: true,
    planType: "business",
    order: 1
  },
  {
    title: "Enterprise plan",
    description: "Billed annually.",
    price: "$199",
    currency: "USD",
    priceSuffix: "/ mo",
    features: [
      "Access to all Business features",
      "Unlimited files uploads",
      "Real-time team collaboration",
      "SSO support and custom user roles",
      "Bulk send & Forms"
    ],
    buttonLabel: "Book a demo",
    buttonLink: "/contact",
    isPopular: false,
    planType: "enterprise",
    order: 2
  }
];

// Integrations data
const integrationsData = [
  {
    name: "Slack",
    category: "Productivity",
    description: "Notify your teammates of the latest activities with instant Slack messages.",
    image: "/assets/images/template/tool-slack.svg",
    order: 0
  },
  {
    name: "Salesforce",
    category: "CRM",
    description: "Leave a lasting impression all done inside Salesforce CPQ platform.",
    image: "/assets/images/template/tool-salesforce.svg",
    order: 1
  },
  {
    name: "Stripe",
    category: "Payment",
    description: "Collect credit card and ACH payments within your sales documents.",
    image: "/assets/images/template/tool-stripe.svg",
    order: 2
  },
  {
    name: "PayPal",
    category: "Payment",
    description: "Provide a world-class checkout experience for your customers.",
    image: "/assets/images/template/tool-paypal.svg",
    order: 3
  },
  {
    name: "HubSpot",
    category: "CRM",
    description: "Expand the ROI from your CRM and unlock easy generation and capabilities.",
    image: "/assets/images/template/tool-hubspot.svg",
    order: 4
  },
  {
    name: "Zapier",
    category: "Integration platforms",
    description: "Create custom, automated workflows using your favorite Zaps.",
    image: "/assets/images/template/tool-zapier.svg",
    order: 5
  }
];

// Footer sections data
const footerSectionsData = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how_it_works" },
      { label: "Features", href: "#features" },
      { label: "Key Goods", href: "#key_features" },
      { label: "Pro Elements", href: "#builder_elements" },
      { label: "Pricing", href: "#pricing" },
      { label: "Changelog", href: "#" }
    ],
    order: 0
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about-us" },
      { label: "Careers", href: "/page-career" },
      { label: "Press", href: "#" },
      { label: "News", href: "/blog" },
      { label: "Media kit", href: "#" },
      { label: "Contact", href: "/contact-us" }
    ],
    order: 1
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Newsletter", href: "#" },
      { label: "Events", href: "#" },
      { label: "Help center", href: "#" },
      { label: "Tutorials", href: "#" },
      { label: "Support", href: "#" }
    ],
    order: 2
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms-and-conditions" },
      { label: "Privacy", href: "/privacy-policy" },
      { label: "Cookies", href: "#" },
      { label: "Licenses", href: "#" },
      { label: "Settings", href: "#" }
    ],
    order: 3
  }
];

// Social links data
const socialLinksData = [
  { platform: "linkedin", href: "#", iconClass: "unicon-logo-linkedin", order: 0 },
  { platform: "facebook", href: "#", iconClass: "unicon-logo-facebook", order: 1 },
  { platform: "twitter", href: "#", iconClass: "unicon-logo-x-filled", order: 2 },
  { platform: "instagram", href: "#", iconClass: "unicon-logo-instagram", order: 3 },
  { platform: "youtube", href: "#", iconClass: "unicon-logo-youtube", order: 4 }
];

// Footer settings data
const footerSettingsData = {
  copyrightText: "© 2024 Eazy. All rights reserved.",
  showNewsletter: true,
  newsletterTitle: "Subscribe to our newsletter",
  newsletterDescription: "Get the latest updates and news directly to your inbox.",
  logoUrl: "/assets/images/common/logo-dark.svg",
  logoAlt: "Eazy"
};

// Site sections data
const siteSectionsData = [
  { name: "hero", displayName: "Hero Section", contentType: "hero", page: "home", order: 0, isActive: true },
  { name: "features", displayName: "Features", contentType: "features", page: "home", order: 1, isActive: true },
  { name: "testimonials", displayName: "Testimonials", contentType: "testimonials", page: "home", order: 2, isActive: true },
  { name: "pricing", displayName: "Pricing", contentType: "pricing", page: "home", order: 3, isActive: true },
  { name: "team", displayName: "Team", contentType: "team", page: "home", order: 4, isActive: true },
  { name: "faq", displayName: "FAQ", contentType: "faq", page: "home", order: 5, isActive: true },
  { name: "integrations", displayName: "Integrations", contentType: "integrations", page: "home", order: 6, isActive: true },
  { name: "cta", displayName: "Call to Action", contentType: "cta", page: "home", order: 7, isActive: true },
  { name: "footer", displayName: "Footer", contentType: "footer", page: "home", order: 8, isActive: true }
];

// Hero sections data
const heroSectionsData = [
  {
    title: "Create stunning websites without coding",
    subtitle: "The easiest way to build your dream website",
    description: "Eazy is a powerful website builder that helps you create beautiful, responsive websites without writing a single line of code.",
    primaryButtonText: "Get Started",
    primaryButtonLink: "/sign-up",
    secondaryButtonText: "Watch Demo",
    secondaryButtonLink: "#demo",
    image: "/assets/images/template/hero-image.png",
    page: "home",
    variant: "default",
    order: 0,
    isActive: true
  },
  {
    title: "About Us",
    subtitle: "Our Story",
    description: "Learn about our journey and the team behind Eazy.",
    primaryButtonText: "Join Us",
    primaryButtonLink: "/page-career",
    page: "about",
    variant: "centered",
    order: 0,
    isActive: true
  },
  {
    title: "Flexible Pricing",
    subtitle: "Choose Your Plan",
    description: "Pick the perfect plan for your needs. No hidden fees, cancel anytime.",
    primaryButtonText: "View Plans",
    primaryButtonLink: "#pricing",
    page: "pricing",
    variant: "minimal",
    order: 0,
    isActive: true
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/cms_eazy';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    // Clear existing data
    console.log('Clearing existing data...');
    await Promise.all([
      FAQ.deleteMany({}),
      Product.deleteMany({}),
      Testimonial.deleteMany({}),
      TeamMember.deleteMany({}),
      Feature.deleteMany({}),
      PricingPlan.deleteMany({}),
      Integration.deleteMany({}),
      FooterSection.deleteMany({}),
      SocialLink.deleteMany({}),
      FooterSettings.deleteMany({}),
      SiteSection.deleteMany({}),
      Hero.deleteMany({})
    ]);
    console.log('Existing data cleared');

    // Seed FAQs
    console.log('Seeding FAQs...');
    await FAQ.insertMany(faqsData);
    console.log(`Seeded ${faqsData.length} FAQs`);

    // Seed Products
    console.log('Seeding Products...');
    await Product.insertMany(productsData);
    console.log(`Seeded ${productsData.length} Products`);

    // Seed Testimonials
    console.log('Seeding Testimonials...');
    await Testimonial.insertMany(testimonialsData);
    console.log(`Seeded ${testimonialsData.length} Testimonials`);

    // Seed Team Members
    console.log('Seeding Team Members...');
    await TeamMember.insertMany(teamData);
    console.log(`Seeded ${teamData.length} Team Members`);

    // Seed Features
    console.log('Seeding Features...');
    await Feature.insertMany(featuresData);
    console.log(`Seeded ${featuresData.length} Features`);

    // Seed Pricing Plans
    console.log('Seeding Pricing Plans...');
    await PricingPlan.insertMany(pricingData);
    console.log(`Seeded ${pricingData.length} Pricing Plans`);

    // Seed Integrations
    console.log('Seeding Integrations...');
    await Integration.insertMany(integrationsData);
    console.log(`Seeded ${integrationsData.length} Integrations`);

    // Seed Footer Sections
    console.log('Seeding Footer Sections...');
    await FooterSection.insertMany(footerSectionsData);
    console.log(`Seeded ${footerSectionsData.length} Footer Sections`);

    // Seed Social Links
    console.log('Seeding Social Links...');
    await SocialLink.insertMany(socialLinksData);
    console.log(`Seeded ${socialLinksData.length} Social Links`);

    // Seed Footer Settings
    console.log('Seeding Footer Settings...');
    await FooterSettings.create(footerSettingsData);
    console.log('Seeded Footer Settings');

    // Seed Site Sections
    console.log('Seeding Site Sections...');
    await SiteSection.insertMany(siteSectionsData);
    console.log(`Seeded ${siteSectionsData.length} Site Sections`);

    // Seed Hero Sections
    console.log('Seeding Hero Sections...');
    await Hero.insertMany(heroSectionsData);
    console.log(`Seeded ${heroSectionsData.length} Hero Sections`);

    console.log('\n========================================');
    console.log('Database seeding completed successfully!');
    console.log('========================================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeder
seedDatabase();
