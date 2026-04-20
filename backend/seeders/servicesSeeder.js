const mongoose = require('mongoose');
const Service = require('../models/services.model');
const ServiceSection = require('../models/serviceSection.model');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cms-eazy';

// Sample Services Data
const servicesData = [
  {
    title: 'Professional Web Development Services',
    slug: 'professional-web-development-services',
    shortDescription: 'Build stunning, high-performance websites tailored to your business needs',
    description: 'Our expert team delivers custom web solutions that drive results and enhance your online presence.',
    features: [
      'Responsive Design',
      'SEO Optimized',
      'Fast Loading Speed',
      'Custom Development',
      'Ongoing Support'
    ],
    price: '$2,999',
    duration: '4-6 weeks',
    category: 'Development',
    tags: ['web development', 'frontend', 'backend', 'full stack'],
    icon: 'fas fa-code',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    heroConfig: {
      heroImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      buttonText: 'Get Started',
      buttonLink: '/contact-us',
      secondaryButtonText: 'View Portfolio',
      secondaryButtonLink: '/page-portfolio',
      gradientFrom: '#667eea',
      gradientTo: '#764ba2',
      showFeatures: true,
      featuresLimit: 5
    },
    order: 1,
    isActive: true
  },
  {
    title: 'Digital Marketing Solutions',
    slug: 'digital-marketing-solutions',
    shortDescription: 'Grow your business with data-driven digital marketing strategies',
    description: 'Reach your target audience and maximize ROI with our comprehensive digital marketing services.',
    features: [
      'SEO & SEM',
      'Social Media Marketing',
      'Content Marketing',
      'Email Campaigns',
      'Analytics & Reporting'
    ],
    price: '$1,499/month',
    duration: 'Ongoing',
    category: 'Marketing',
    tags: ['marketing', 'seo', 'social media', 'ppc'],
    icon: 'fas fa-bullhorn',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    heroConfig: {
      heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      buttonText: 'Start Marketing',
      buttonLink: '/contact-us',
      gradientFrom: '#f093fb',
      gradientTo: '#f5576c',
      showFeatures: true,
      featuresLimit: 5
    },
    order: 2,
    isActive: true
  }
];

// Sample Service Sections Data
const generateSectionsForService = (service) => {
  const sections = [];

  // 1. Features Grid Section
  sections.push({
    serviceName: service.title,
    serviceSlug: service.slug,
    sectionType: 'features_grid',
    title: 'Our Features',
    subtitle: 'Everything you need to succeed',
    description: 'Comprehensive features designed to give you the competitive edge',
    contentItems: [
      {
        title: 'Fast Performance',
        description: 'Lightning-fast load times for better user experience and improved SEO rankings',
        icon: 'fas fa-bolt',
        order: 0
      },
      {
        title: 'Responsive Design',
        description: 'Perfect display on all devices, from mobile phones to desktop computers',
        icon: 'fas fa-mobile-alt',
        order: 1
      },
      {
        title: 'SEO Optimized',
        description: 'Built with best practices to rank higher in search engine results',
        icon: 'fas fa-search',
        order: 2
      },
      {
        title: '24/7 Support',
        description: 'Round-the-clock support to help whenever you need assistance',
        icon: 'fas fa-headset',
        order: 3
      }
    ],
    sectionStyles: {
      backgroundColor: '#667eea',
      textColor: '#ffffff',
      headingColor: '#ffffff',
      padding: '80px 20px'
    },
    order: 1,
    isActive: true
  });

  // 2. Process Steps Section
  sections.push({
    serviceName: service.title,
    serviceSlug: service.slug,
    sectionType: 'process_steps',
    title: 'How It Works',
    subtitle: 'Our proven process',
    description: 'Simple steps to get started with our services',
    contentItems: [
      {
        number: '1',
        title: 'Consultation',
        description: 'We discuss your needs, goals, and project requirements in detail',
        icon: 'fas fa-comments',
        order: 0
      },
      {
        number: '2',
        title: 'Planning',
        description: 'Create a detailed project roadmap with timelines and milestones',
        icon: 'fas fa-clipboard-list',
        order: 1
      },
      {
        number: '3',
        title: 'Development',
        description: 'Build your solution with expertise, following best practices',
        icon: 'fas fa-code',
        order: 2
      },
      {
        number: '4',
        title: 'Launch',
        description: 'Deploy your project and celebrate the successful launch',
        icon: 'fas fa-rocket',
        order: 3
      }
    ],
    sectionStyles: {
      backgroundColor: '#f8f9fa',
      textColor: '#1a1a1a',
      headingColor: '#1a1a1a',
      padding: '80px 20px'
    },
    order: 2,
    isActive: true
  });

  // 3. Stats Counter Section
  sections.push({
    serviceName: service.title,
    serviceSlug: service.slug,
    sectionType: 'stats_counter',
    title: 'Our Track Record',
    subtitle: 'Numbers that speak for themselves',
    contentItems: [
      {
        title: '500+',
        description: 'Projects Completed',
        icon: 'fas fa-check-circle',
        order: 0
      },
      {
        title: '10K+',
        description: 'Active Users',
        icon: 'fas fa-users',
        order: 1
      },
      {
        title: '99.9%',
        description: 'Uptime Guarantee',
        icon: 'fas fa-server',
        order: 2
      },
      {
        title: '24/7',
        description: 'Support Available',
        icon: 'fas fa-headset',
        order: 3
      }
    ],
    sectionStyles: {
      backgroundColor: '#f093fb',
      textColor: '#ffffff',
      headingColor: '#ffffff',
      padding: '80px 20px'
    },
    order: 3,
    isActive: true
  });

  // 4. Testimonials Section
  sections.push({
    serviceName: service.title,
    serviceSlug: service.slug,
    sectionType: 'testimonials',
    title: 'What Our Clients Say',
    subtitle: 'Don\'t just take our word for it',
    contentItems: [
      {
        title: 'John Doe',
        description: 'Working with this team has been an absolute pleasure. They delivered beyond our expectations and on time! The attention to detail and professionalism was outstanding.',
        image: 'https://ui-avatars.com/api/?name=John+Doe&size=200&background=667eea&color=fff',
        linkText: 'CEO, Tech Corp',
        order: 0
      },
      {
        title: 'Jane Smith',
        description: 'Professional, responsive, and highly skilled. Our website looks amazing and performs flawlessly. We\'ve seen a 200% increase in conversions since launch.',
        image: 'https://ui-avatars.com/api/?name=Jane+Smith&size=200&background=f093fb&color=fff',
        linkText: 'Founder, StartupX',
        order: 1
      },
      {
        title: 'Mike Johnson',
        description: 'The best investment we made for our business. ROI was visible within the first month! Their expertise and dedication to our success was evident throughout.',
        image: 'https://ui-avatars.com/api/?name=Mike+Johnson&size=200&background=764ba2&color=fff',
        linkText: 'Marketing Director, BigCo',
        order: 2
      }
    ],
    sectionStyles: {
      backgroundColor: '#ffffff',
      textColor: '#1a1a1a',
      headingColor: '#1a1a1a',
      padding: '80px 20px'
    },
    order: 4,
    isActive: true
  });

  // 5. CTA Section
  sections.push({
    serviceName: service.title,
    serviceSlug: service.slug,
    sectionType: 'cta_section',
    title: 'Ready to Get Started?',
    subtitle: 'Let\'s build something amazing together',
    description: 'Join hundreds of satisfied clients who have transformed their business with our services',
    contentItems: [
      {
        title: 'Get Started Free',
        link: '/contact-us',
        order: 0
      },
      {
        title: 'Schedule Demo',
        link: '/contact-us',
        linkText: 'outline',
        order: 1
      }
    ],
    sectionStyles: {
      backgroundColor: '#667eea',
      textColor: '#ffffff',
      headingColor: '#ffffff',
      padding: '100px 20px'
    },
    order: 5,
    isActive: true
  });

  return sections;
};

const seedServicesAndSections = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Service.deleteMany({});
    await ServiceSection.deleteMany({});
    console.log('✅ Cleared existing services and sections');

    // Insert services
    const services = await Service.insertMany(servicesData);
    console.log(`✅ Created ${services.length} services`);

    // Generate and insert sections for each service
    let totalSections = 0;
    for (const service of services) {
      const sections = generateSectionsForService(service);
      await ServiceSection.insertMany(sections);
      totalSections += sections.length;
      console.log(`✅ Created ${sections.length} sections for "${service.title}"`);
    }

    console.log(`\n🎉 Seeding completed successfully!`);
    console.log(`📊 Summary:`);
    console.log(`   - Services: ${services.length}`);
    console.log(`   - Total Sections: ${totalSections}`);
    console.log(`   - Section Types: features_grid, process_steps, stats_counter, testimonials, cta_section`);
    console.log(`\n🔗 You can now access:`);
    services.forEach(service => {
      console.log(`   - http://localhost:5173/services/${service.slug}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeder
seedServicesAndSections();
