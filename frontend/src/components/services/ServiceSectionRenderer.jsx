import React from 'react';
import AccSoftBanBelow from './AccSoftBanBelow';
import AccSoftware from './AccSoftware';
import HomeFeatures from './HomeFeatures';
import ProcessSection from './ProcessSection';
import WhySection from './WhySection';
import ParallaxContentSection from '../serviceSections/sections/ParallaxContentSection';
import StickyContentSection from '../serviceSections/sections/StickyContentSection';
import FAQSection from '../serviceSections/sections/FAQSection';
import AboutAccordionSection from '../serviceSections/sections/AboutAccordionSection';
import FeaturesShowcaseSection from '../serviceSections/sections/FeaturesShowcaseSection';
import InfoCardsSection from '../serviceSections/sections/InfoCardsSection';
import TextContentSection from '../serviceSections/sections/TextContentSection';

const ServiceSectionRenderer = ({ section }) => {
  if (!section || !section.isActive) return null;

  // Render the appropriate component based on section type
  switch (section.sectionType) {
    case 'banner_below':
      return <AccSoftBanBelow section={section} />;

    case 'software_features':
      return <AccSoftware section={section} />;

    case 'features_grid':
      return <HomeFeatures section={section} />;

    case 'process_section':
      return <ProcessSection section={section} />;

    case 'why_section':
      return <WhySection section={section} />;

    case 'parallax_content':
      return <ParallaxContentSection section={section} />;

    case 'sticky_content':
      return <StickyContentSection section={section} />;

    case 'faq_accordion':
      return <FAQSection section={section} />;

    case 'about_accordion':
      return <AboutAccordionSection section={section} />;

    case 'features_showcase':
      return <FeaturesShowcaseSection section={section} />;

    case 'info_cards':
      return <InfoCardsSection section={section} />;

    case 'text_content':
      return <TextContentSection section={section} />;

    case 'custom_section':
      // For custom sections, you can add a generic renderer or let users add custom components
      return (
        <div
          className="custom-section"
          style={{
            backgroundColor: section.backgroundColor || '#ffffff',
            color: section.textColor || '#000000'
          }}
        >
          <div className="container">
            {section.title && <h2>{section.title}</h2>}
            {section.description && <p>{section.description}</p>}
            {section.image && <img src={section.image} alt={section.title || 'Custom'} />}
          </div>
        </div>
      );

    default:
      return null;
  }
};

export default ServiceSectionRenderer;
