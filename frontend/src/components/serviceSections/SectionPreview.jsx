import React from 'react';
import FeaturesGridSection from './sections/FeaturesGridSection';
import ProcessStepsSection from './sections/ProcessStepsSection';
import WhyChooseSection from './sections/WhyChooseSection';
import ContentBlocksSection from './sections/ContentBlocksSection';
import StatsCounterSection from './sections/StatsCounterSection';
import TestimonialsSection from './sections/TestimonialsSection';
import CTASection from './sections/CTASection';
import ParallaxContentSection from './sections/ParallaxContentSection';
import StickyContentSection from './sections/StickyContentSection';
import FAQSection from './sections/FAQSection';
import AboutAccordionSection from './sections/AboutAccordionSection';
import FeaturesShowcaseSection from './sections/FeaturesShowcaseSection';
import InfoCardsSection from './sections/InfoCardsSection';
import TextContentSection from './sections/TextContentSection';

const SectionPreview = ({ section }) => {
  if (!section) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="text-center py-12">
          <p className="text-gray-500">No section data to preview</p>
          <p className="text-sm text-gray-400 mt-2">Fill in the section details to see a live preview</p>
        </div>
      </div>
    );
  }

  // Render the appropriate section component based on sectionType
  const renderSectionComponent = () => {
    // For predefined section types, use the actual React components
    switch (section.sectionType) {
      case 'features_grid':
        return <FeaturesGridSection section={section} />;

      case 'process_steps':
        return <ProcessStepsSection section={section} />;

      case 'why_choose':
        return <WhyChooseSection section={section} />;

      case 'content_blocks':
        return <ContentBlocksSection section={section} />;

      case 'stats_counter':
        return <StatsCounterSection section={section} />;

      case 'testimonials':
        return <TestimonialsSection section={section} />;

      case 'cta_section':
        return <CTASection section={section} />;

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
        // For custom sections with HTML/CSS, render the HTML content
        if (section.htmlContent) {
          return (
            <div
              style={{
                backgroundColor: section.sectionStyles?.backgroundColor || '#ffffff',
                color: section.sectionStyles?.textColor || '#2a2a72',
                padding: section.sectionStyles?.padding || '80px 20px',
                minHeight: '400px'
              }}
              dangerouslySetInnerHTML={{ __html: section.htmlContent }}
            />
          );
        }
        return (
          <div className="text-center py-12">
            <p className="text-gray-500">No HTML content to preview</p>
            <p className="text-sm text-gray-400 mt-2">Add HTML in the HTML/CSS tab to see your custom section</p>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <p className="text-gray-500">Unknown section type: {section.sectionType}</p>
            <p className="text-sm text-gray-400 mt-2">Please select a valid section type</p>
          </div>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="mb-4 pb-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">Live Preview</h3>
        <p className="text-sm text-gray-500 mt-1">
          Preview how your section will appear on the website
        </p>
      </div>

      <div
        style={{
          border: '1px dashed #e0e0e0',
          borderRadius: '8px',
          overflow: 'hidden',
          minHeight: '200px'
        }}
      >
        {renderSectionComponent()}
      </div>

      {/* Preview Info */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm">
          <div className="text-gray-600">
            <span className="font-medium">Section Type:</span>{' '}
            <span className="text-gray-800">{section.sectionType || 'Not selected'}</span>
          </div>
          {section.contentItems && (
            <div className="text-gray-600">
              <span className="font-medium">Items:</span>{' '}
              <span className="text-gray-800">{section.contentItems.length}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SectionPreview;
