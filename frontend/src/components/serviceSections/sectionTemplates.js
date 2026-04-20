export const SECTION_TEMPLATES = {
  features_grid: {
    name: 'Features Grid',
    description: 'Showcase features with SVG icons in a professional grid layout',
    icon: '✨',
    designNote: 'Blue gradient theme (#1338be, #2a2a72), clean grid, SVG icons only',
    defaultData: {
      title: 'Our Features',
      subtitle: 'WHAT WE OFFER',
      description: 'Comprehensive features designed to give you the competitive edge',
      contentItems: [
        {
          type: 'feature',
          title: 'Fast Performance',
          description: 'Lightning-fast load times for better user experience',
          image: '', // Add SVG icon URL here
          order: 0
        },
        {
          type: 'feature',
          title: 'Secure & Reliable',
          description: 'Bank-level security with 99.9% uptime guarantee',
          image: '', // Add SVG icon URL here
          order: 1
        },
        {
          type: 'feature',
          title: '24/7 Support',
          description: 'Our team is always here to help you succeed',
          image: '', // Add SVG icon URL here
          order: 2
        }
      ],
      sectionStyles: {
        backgroundColor: '#ffffff',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '100px 5%'
      }
    },
    variants: {
      variant_1: {
        name: 'Standard Grid',
        preview: 'Clean 3-column grid with SVG icons'
      }
    }
  },

  process_steps: {
    name: 'Process Steps',
    description: 'Display step-by-step process with numbered circles',
    icon: '📝',
    designNote: 'Blue gradient numbered circles, auto-numbered steps, clean layout',
    defaultData: {
      title: 'How It Works',
      subtitle: 'OUR PROCESS',
      description: 'Simple steps to get started with our services',
      contentItems: [
        {
          type: 'step',
          title: 'Consultation',
          description: 'We discuss your needs and goals in detail',
          image: '', // Optional SVG icon URL
          order: 0
        },
        {
          type: 'step',
          title: 'Planning',
          description: 'Create a detailed roadmap for success',
          image: '', // Optional SVG icon URL
          order: 1
        },
        {
          type: 'step',
          title: 'Development',
          description: 'Build your solution with expertise',
          image: '', // Optional SVG icon URL
          order: 2
        },
        {
          type: 'step',
          title: 'Launch',
          description: 'Deploy and celebrate your success',
          image: '', // Optional SVG icon URL
          order: 3
        }
      ],
      sectionStyles: {
        backgroundColor: '#f8f9fa',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '100px 5%'
      }
    },
    variants: {
      variant_1: {
        name: 'Numbered Steps',
        preview: 'Steps with blue gradient numbered circles'
      }
    }
  },

  why_choose: {
    name: 'Why Choose Us',
    description: 'Highlight your competitive advantages and benefits',
    icon: '⭐',
    designNote: 'SVG icons with text, clean layout, blue theme',
    defaultData: {
      title: 'Why Choose Us',
      subtitle: 'OUR ADVANTAGES',
      description: 'Discover what makes us different from the competition',
      contentItems: [
        {
          type: 'card',
          title: 'Expert Team',
          description: 'Industry-leading professionals with years of experience',
          image: '', // Add SVG icon URL here
          order: 0
        },
        {
          type: 'card',
          title: 'Proven Results',
          description: 'Track record of successful projects and satisfied clients',
          image: '', // Add SVG icon URL here
          order: 1
        },
        {
          type: 'card',
          title: 'Affordable Pricing',
          description: 'Competitive rates without compromising on quality',
          image: '', // Add SVG icon URL here
          order: 2
        }
      ],
      sectionStyles: {
        backgroundColor: '#ffffff',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '100px 5%'
      }
    },
    variants: {
      variant_1: {
        name: 'Benefits Cards',
        preview: 'Icon + text layout with clean design'
      }
    }
  },

  content_blocks: {
    name: 'Content Blocks',
    description: 'Alternating image and text blocks for detailed content',
    icon: '📄',
    designNote: 'Alternating layout, rounded images, blue gradient buttons',
    defaultData: {
      title: 'Our Solutions',
      subtitle: 'WHAT WE DO',
      description: 'Comprehensive solutions tailored to your needs',
      contentItems: [
        {
          type: 'card',
          title: 'Custom Development',
          description: 'Build exactly what you need with our custom development services. We create tailored solutions that fit your unique requirements.',
          image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600',
          link: '/contact-us',
          linkText: 'Learn More',
          order: 0
        }
      ],
      sectionStyles: {
        backgroundColor: '#f8f9fa',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '100px 5%'
      }
    },
    variants: {
      variant_1: {
        name: 'Image + Text',
        preview: 'Alternating image/text blocks'
      }
    }
  },

  stats_counter: {
    name: 'Statistics Counter',
    description: 'Display impressive numbers and metrics',
    icon: '📊',
    designNote: 'Blue gradient background, white text, clean stats layout',
    defaultData: {
      title: 'Our Track Record',
      subtitle: 'BY THE NUMBERS',
      description: 'Results that speak for themselves',
      contentItems: [
        {
          type: 'card',
          title: '500+',
          description: 'Projects Completed',
          image: '', // Optional SVG icon URL
          order: 0
        },
        {
          type: 'card',
          title: '10K+',
          description: 'Active Users',
          image: '', // Optional SVG icon URL
          order: 1
        },
        {
          type: 'card',
          title: '99.9%',
          description: 'Uptime Guarantee',
          image: '', // Optional SVG icon URL
          order: 2
        },
        {
          type: 'card',
          title: '24/7',
          description: 'Support Available',
          image: '', // Optional SVG icon URL
          order: 3
        }
      ],
      sectionStyles: {
        backgroundColor: 'linear-gradient(135deg, #1338be, #2a2a72)',
        textColor: '#ffffff',
        headingColor: '#ffffff',
        padding: '100px 5%'
      }
    },
    variants: {
      variant_1: {
        name: 'Stats Grid',
        preview: 'Blue gradient background with white stats'
      }
    }
  },

  testimonials: {
    name: 'Testimonials',
    description: 'Showcase customer reviews and success stories',
    icon: '💬',
    designNote: 'Clean quote cards with avatars, bordered design, blue theme',
    defaultData: {
      title: 'What Our Clients Say',
      subtitle: 'TESTIMONIALS',
      description: 'Don\'t just take our word for it - hear from our satisfied clients',
      contentItems: [
        {
          type: 'card',
          title: 'John Doe',
          description: 'Working with this team has been an absolute pleasure. They delivered beyond our expectations and on time!',
          image: 'https://ui-avatars.com/api/?name=John+Doe&size=200&background=1338be&color=fff',
          linkText: 'CEO, Tech Corp',
          order: 0
        },
        {
          type: 'card',
          title: 'Jane Smith',
          description: 'Professional, responsive, and highly skilled. Our website looks amazing and performs flawlessly.',
          image: 'https://ui-avatars.com/api/?name=Jane+Smith&size=200&background=1338be&color=fff',
          linkText: 'Founder, StartupX',
          order: 1
        },
        {
          type: 'card',
          title: 'Mike Johnson',
          description: 'The best investment we made for our business. ROI was visible within the first month!',
          image: 'https://ui-avatars.com/api/?name=Mike+Johnson&size=200&background=1338be&color=fff',
          linkText: 'Marketing Director, BigCo',
          order: 2
        }
      ],
      sectionStyles: {
        backgroundColor: '#ffffff',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '100px 5%'
      }
    },
    variants: {
      variant_1: {
        name: 'Quote Cards',
        preview: 'Cards with quotes and avatars'
      }
    }
  },

  cta_section: {
    name: 'Call to Action',
    description: 'Encourage visitors to take action with compelling CTAs',
    icon: '🎯',
    designNote: 'Blue gradient background, white buttons, center-aligned',
    defaultData: {
      title: 'Ready to Get Started?',
      subtitle: 'Let\'s build something amazing together',
      description: 'Join hundreds of satisfied clients who have transformed their business with our services',
      contentItems: [
        {
          type: 'card',
          title: 'Get Started Free',
          link: '/contact-us',
          order: 0
        },
        {
          type: 'card',
          title: 'Schedule Demo',
          link: '/contact-us',
          linkText: 'outline',
          order: 1
        }
      ],
      sectionStyles: {
        backgroundColor: 'linear-gradient(135deg, #1338be, #2a2a72)',
        textColor: '#ffffff',
        headingColor: '#ffffff',
        padding: '100px 5%'
      }
    },
    variants: {
      variant_1: {
        name: 'Centered CTA',
        preview: 'Full-width CTA with 2 buttons'
      }
    }
  },

  parallax_content: {
    name: 'Parallax Content',
    description: 'Create engaging parallax sections with content on left and image on right',
    icon: '🌄',
    designNote: 'Fixed/sticky images with scrolling content, modern split layout, smooth parallax effect',
    defaultData: {
      title: 'Experience The Difference',
      subtitle: 'PARALLAX SHOWCASE',
      description: 'Engaging content with stunning visual parallax effects',
      contentItems: [
        {
          type: 'parallax_block',
          title: 'Innovative Solutions',
          description: 'We bring cutting-edge technology and creative thinking to every project. Our team specializes in delivering solutions that not only meet your needs but exceed your expectations.',
          image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
          link: '/contact-us',
          linkText: 'Learn More',
          order: 0
        },
        {
          type: 'parallax_block',
          title: 'Customer-Centric Approach',
          description: 'Your success is our priority. We work closely with you at every step, ensuring transparent communication and delivering results that drive your business forward.',
          image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
          link: '/contact-us',
          linkText: 'Get Started',
          order: 1
        },
        {
          type: 'parallax_block',
          title: 'Proven Track Record',
          description: 'With hundreds of successful projects and satisfied clients, we have the experience and expertise to tackle any challenge. Our portfolio speaks for itself.',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
          link: '/contact-us',
          linkText: 'View Portfolio',
          order: 2
        }
      ],
      sectionStyles: {
        backgroundColor: '#ffffff',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '0'
      }
    },
    variants: {
      variant_1: {
        name: 'Left Content Right Image',
        preview: 'Content on left, sticky parallax image on right'
      }
    }
  },

  sticky_content: {
    name: 'Sticky Navigation Content',
    description: 'Sticky navigation menu with scrolling content sections',
    icon: '📌',
    designNote: 'Left sticky navigation, right scrolling content, active section highlighting',
    defaultData: {
      title: 'Grow With Us',
      subtitle: 'OUR SERVICES',
      description: 'Navigate through our comprehensive service offerings',
      contentItems: [
        {
          type: 'content_section',
          title: 'Media Relations',
          description: 'Build strong relationships with media outlets and manage your public image effectively. Our team ensures your story reaches the right audience through strategic media placements and press releases.',
          image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
          order: 0
        },
        {
          type: 'content_section',
          title: 'Crisis Management',
          description: 'Navigate challenging situations with confidence. Our crisis management experts provide 24/7 support to protect and restore your reputation during critical moments.',
          image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
          order: 1
        },
        {
          type: 'content_section',
          title: 'Social Media Strategy',
          description: 'Engage your audience with data-driven social media campaigns. We create compelling content and manage your presence across all major platforms.',
          image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
          order: 2
        },
        {
          type: 'content_section',
          title: 'Brand Development',
          description: 'Create a memorable brand identity that resonates with your target market. From logo design to brand guidelines, we help you stand out.',
          image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80',
          order: 3
        }
      ],
      sectionStyles: {
        backgroundColor: '#ffffff',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '80px 0'
      }
    },
    variants: {
      variant_1: {
        name: 'Left Navigation',
        preview: 'Navigation on left, content on right with active highlighting'
      }
    }
  },

  faq_accordion: {
    name: 'FAQ Accordion',
    description: 'Frequently Asked Questions with smooth accordion expand/collapse',
    icon: '❓',
    designNote: 'Clean accordion design with smooth animations, plus icon rotates on open',
    defaultData: {
      title: 'Frequently Asked Questions',
      subtitle: 'FAQ',
      description: 'Find answers to common questions about our services',
      contentItems: [
        {
          type: 'accordion_item',
          title: 'What services do you offer?',
          description: 'We offer a comprehensive range of digital services including web development, mobile app development, UI/UX design, digital marketing, and cloud solutions. Our team of experts works closely with you to deliver solutions tailored to your specific business needs.',
          order: 0
        },
        {
          type: 'accordion_item',
          title: 'How long does a typical project take?',
          description: 'Project timelines vary based on scope and complexity. A simple website might take 2-4 weeks, while a complex web application could take 3-6 months. We provide detailed project timelines during our initial consultation and keep you updated throughout the development process.',
          order: 1
        },
        {
          type: 'accordion_item',
          title: 'What is your pricing structure?',
          description: 'Our pricing is project-based and depends on your specific requirements. We offer flexible payment plans and transparent pricing with no hidden fees. Contact us for a free consultation and detailed quote tailored to your project.',
          order: 2
        },
        {
          type: 'accordion_item',
          title: 'Do you provide ongoing support?',
          description: 'Yes! We offer comprehensive maintenance and support packages to keep your digital solutions running smoothly. This includes regular updates, security patches, bug fixes, and technical support. Support packages can be customized based on your needs.',
          order: 3
        },
        {
          type: 'accordion_item',
          title: 'Can you work with our existing systems?',
          description: 'Absolutely! We have extensive experience integrating with existing systems and platforms. Whether you need to connect to legacy systems, third-party APIs, or modern cloud services, our team can create seamless integrations that enhance your current infrastructure.',
          order: 4
        }
      ],
      sectionStyles: {
        backgroundColor: '#ffffff',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '80px 0'
      }
    },
    variants: {
      variant_1: {
        name: 'Standard Accordion',
        preview: 'Clean accordion with smooth animations and plus/minus icons'
      }
    }
  },
  about_accordion: {
    name: 'About Accordion',
    description: 'About Us section with accordion dropdown similar to Hirola website',
    icon: '📋',
    designNote: 'Hirola-style accordion with left content and right image, dropdown icon animations',
    defaultData: {
      title: 'Why Choose Our Services',
      subtitle: 'ABOUT US',
      description: 'Discover what makes us different and why clients trust us with their business',
      contentItems: [
        {
          type: 'accordion_item',
          title: 'Industry Expertise',
          description: 'With over a decade of experience in the industry, our team brings unparalleled knowledge and insights to every project. We stay ahead of trends and continuously adapt to deliver cutting-edge solutions.',
          order: 0
        },
        {
          type: 'accordion_item',
          title: 'Client-Focused Approach',
          description: 'Your success is our mission. We work collaboratively with you, maintaining transparent communication and ensuring that every decision aligns with your business goals and vision.',
          order: 1
        },
        {
          type: 'accordion_item',
          title: 'Quality Assurance',
          description: 'We maintain rigorous quality standards throughout the development process. Every deliverable undergoes thorough testing to ensure it meets our high standards and exceeds your expectations.',
          order: 2
        },
        {
          type: 'accordion_item',
          title: 'Scalable Solutions',
          description: 'Our solutions are built to grow with your business. We use modern technologies and best practices to create flexible, scalable systems that adapt to your evolving needs.',
          order: 3
        },
        {
          type: 'accordion_item',
          title: 'Ongoing Support',
          description: 'Our relationship doesn\'t end at launch. We provide comprehensive support and maintenance services to ensure your systems continue to perform optimally and stay secure.',
          order: 4
        }
      ],
      sectionStyles: {
        backgroundColor: '#ffffff',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '100px 0'
      }
    },
    variants: {
      variant_1: {
        name: 'Hirola Style',
        preview: 'Left accordion content, right image with smooth dropdown animations'
      }
    }
  },
  features_showcase: {
    name: 'Features Showcase',
    description: 'Grid of features with icons and expandable content on mobile',
    icon: '⚡',
    designNote: 'MyBillbook-style features grid with icon+text layout, Show More/Less on mobile',
    defaultData: {
      title: 'Work Easy with Easy Features',
      subtitle: 'Features',
      description: 'Comprehensive features designed to streamline your workflow',
      contentItems: [
        {
          type: 'feature',
          title: 'Super Dashboard',
          description: 'Monitor all your business metrics in one powerful dashboard',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100',
          order: 0
        },
        {
          type: 'feature',
          title: 'POS Billing',
          description: 'Fast and efficient point-of-sale billing system',
          image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=100',
          order: 1
        },
        {
          type: 'feature',
          title: 'E-Invoicing',
          description: 'Generate GST-compliant electronic invoices instantly',
          image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=100',
          order: 2
        },
        {
          type: 'feature',
          title: 'Customize Invoices',
          description: 'Create professional invoices with your brand identity',
          image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=100',
          order: 3
        },
        {
          type: 'feature',
          title: 'Thermal Printing',
          description: 'Print receipts and invoices with thermal printers',
          image: 'https://images.unsplash.com/photo-1612538498613-c6e11f32b75e?w=100',
          order: 4
        },
        {
          type: 'feature',
          title: 'Activity Logs',
          description: 'Track all user activities and system changes',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100',
          order: 5
        }
      ],
      sectionStyles: {
        backgroundColor: '#ffffff',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '80px 0'
      }
    },
    variants: {
      variant_1: {
        name: 'Icon Grid',
        preview: '3-column grid with icon+text, expandable on mobile'
      }
    }
  },
  info_cards: {
    name: 'Info Cards',
    description: 'Prominent information cards with carousel on mobile',
    icon: '💼',
    designNote: 'MyBillbook-style cards with large icons, auto-carousel on mobile',
    defaultData: {
      title: 'Powerful Weapons to Boost Your Business',
      subtitle: 'Reasons to Choose Us',
      description: 'Comprehensive solutions designed to take your business to the next level',
      contentItems: [
        {
          type: 'card',
          title: 'Inventory Management',
          description: 'Create unlimited products, variants, warehouses, stock inputs and comprehensive reports',
          image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=200',
          link: '/contact-us',
          linkText: 'Learn More',
          order: 0
        },
        {
          type: 'card',
          title: 'Invoicing & E-Invoicing',
          description: 'Create unlimited GST invoices, SEZ & export invoices, e-way bills and purchase orders',
          image: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=200',
          link: '/contact-us',
          linkText: 'Learn More',
          order: 1
        },
        {
          type: 'card',
          title: 'Accounting & Reports',
          description: 'Generate reports of profit & loss, ledger, credits, GSTIN in all formats',
          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200',
          link: '/contact-us',
          linkText: 'Learn More',
          order: 2
        },
        {
          type: 'card',
          title: 'GST Filings',
          description: 'File your GST and generate reports for easy IT filing',
          image: 'https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=200',
          link: '/contact-us',
          linkText: 'Learn More',
          order: 3
        },
        {
          type: 'card',
          title: 'All-in-One Platform',
          description: 'Inventory management, e-invoicing, accounts, GST returns, TDS, CESS - all in one place',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200',
          link: '/contact-us',
          linkText: 'Learn More',
          order: 4
        },
        {
          type: 'card',
          title: 'Advanced Charts',
          description: 'Real-time monitoring of total sales, purchases, stocks, expenses and more',
          image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200',
          link: '/contact-us',
          linkText: 'Learn More',
          order: 5
        }
      ],
      sectionStyles: {
        backgroundColor: '#ffffff',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '80px 0'
      }
    },
    variants: {
      variant_1: {
        name: 'Card Grid with Carousel',
        preview: '3-column grid on desktop, auto-carousel on mobile'
      }
    }
  },
  text_content: {
    name: 'Text Content',
    description: 'Simple section with title and rich text content',
    icon: '📝',
    designNote: 'Clean text section with centered title and left-aligned content, supports rich text',
    defaultData: {
      title: 'About Our Services',
      subtitle: 'LEARN MORE',
      description: '<p>We are committed to delivering exceptional solutions that drive real results for your business. Our team of experts combines years of industry experience with cutting-edge technology to create innovative solutions tailored to your unique needs.</p><h3>Our Approach</h3><p>We believe in a collaborative approach that puts your business goals at the center of everything we do. From initial consultation to final delivery, we work closely with you to ensure every aspect of your project exceeds expectations.</p><h3>Why Choose Us</h3><ul><li>Proven track record of successful project delivery</li><li>Dedicated team of experienced professionals</li><li>Cutting-edge technology and best practices</li><li>Transparent communication throughout the process</li><li>Ongoing support and maintenance</li></ul><p>Ready to take your business to the next level? <strong>Contact us today</strong> to learn how we can help you achieve your goals.</p>',
      sectionStyles: {
        backgroundColor: '#ffffff',
        textColor: '#2a2a72',
        headingColor: '#1338be',
        padding: '80px 0'
      }
    },
    variants: {
      variant_1: {
        name: 'Standard Text',
        preview: 'Centered title with rich text content'
      }
    }
  }
};

export const getAllSectionTypes = () => {
  return Object.keys(SECTION_TEMPLATES).map(key => ({
    value: key,
    label: SECTION_TEMPLATES[key].name,
    icon: SECTION_TEMPLATES[key].icon,
    description: SECTION_TEMPLATES[key].description,
    designNote: SECTION_TEMPLATES[key].designNote
  }));
};

export const getTemplateDefaults = (sectionType, variant = 'variant_1') => {
  const template = SECTION_TEMPLATES[sectionType];
  if (!template) return null;

  return {
    ...template.defaultData,
    sectionType,
    templateVariant: variant
  };
};

// Design presets for quick styling - Blue Gradient Theme
export const DESIGN_PRESETS = {
  white: {
    name: 'Clean White',
    backgroundColor: '#ffffff',
    textColor: '#2a2a72',
    headingColor: '#1338be',
    padding: '100px 5%'
  },
  blue: {
    name: 'Bold Blue',
    backgroundColor: '#1338be',
    textColor: '#ffffff',
    headingColor: '#ffffff',
    padding: '100px 5%'
  },
  gray: {
    name: 'Light Gray',
    backgroundColor: '#f8f9fa',
    textColor: '#2a2a72',
    headingColor: '#1338be',
    padding: '100px 5%'
  },
  gradient: {
    name: 'Blue Gradient',
    backgroundColor: 'linear-gradient(135deg, #1338be, #2a2a72)',
    textColor: '#ffffff',
    headingColor: '#ffffff',
    padding: '100px 5%'
  }
};
