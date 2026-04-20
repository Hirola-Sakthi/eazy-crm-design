import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import "./AccordionFeatureShowcase.css";

/**
 * AccordionFeatureShowcase
 * An interactive feature section featuring a vertical accordion 
 * synchronized with a side-by-side image showcase.
 * 
 * Props:
 *  - title       {string} - The section headline
 *  - description {string} - The section sub-headline
 *  - features    {Array}  - [{ title, description, image }]
 *  - variant     {string} - 'premium-blue' | 'white'
 *  - reverse     {boolean}- Swaps image and accordion columns
 */
export default function AccordionFeatureShowcase({
  title = "Recommendation",
  description = "Use Zuno's recommendation capabilities to suggest appropriate products, services, and solutions to your customers to improve their experiences.",
  features = [
    {
      title: "Recommendation builder",
      description: "Zuno assists you in identifying the product or service that a potential customer is most likely to be interested in, enabling you to recommend it to them.",
      image: "https://www.zohowebstatic.com/sites/zweb/images/crm/features/ai-recommendation-builder-in-zoho-crm.svg"
    },
    {
      title: "Next best experience",
      description: "Zero in on the next ideal step to enhance the buying experience, such as sending emails or scheduling calls and meetings for your open deals.",
      image: "https://www.zohowebstatic.com/sites/zweb/images/crm/features/ai-next-best-experience-in-zoho-crm.svg"
    },
    {
      title: "Similarity recommender",
      description: "Close your deals more efficiently by referring to previously closed records with similar attributes and understanding how these previous deals went through.",
      image: "https://www.zohowebstatic.com/sites/zweb/images/crm/features/ai-similarity-recommender-in-zoho-crm.svg"
    },
    {
      title: "Best time to contact",
      description: "Leverage smart suggestions for the best time and mode to contact each customer so you can connect with them at their convenience.",
      image: "https://www.zohowebstatic.com/sites/zweb/images/crm/features/ai-best-time-to-contact-zoho-crm.svg"
    }
  ],
  variant = "white",
  reverse = false
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className={`afs-section afs-${variant} ${reverse ? "afs-reverse" : ""}`}>
      <div className="afs-container">
        {/* Header */}
        <div className="afs-header">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="afs-title"
          >
            {title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="afs-desc"
          >
            {description}
          </motion.p>
        </div>

        {/* Main Grid */}
        <div className="afs-grid">
          {/* Column 1: Accordion */}
          <div className="afs-col-accordion">
            {features.map((feature, index) => (
              <AccordionItem 
                key={index}
                index={index}
                active={activeIndex === index}
                feature={feature}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>

          {/* Column 2: Image Showcase */}
          <div className="afs-col-image">
            <div className="afs-img-viewport">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeIndex}
                  src={features[activeIndex].image}
                  alt={features[activeIndex].title}
                  initial={{ opacity: 0, scale: 0.95, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 1.05, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="afs-main-image"
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AccordionItem({ feature, index, active, onClick }) {
  return (
    <div 
      className={`afs-item ${active ? "afs-active" : ""}`}
      onClick={onClick}
    >
      <div className="afs-item-header">
        <span className="afs-item-title">{feature.title}</span>
        <motion.div 
          animate={{ rotate: active ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="afs-icon"
        >
          <ChevronDown size={20} />
        </motion.div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="afs-item-content"
          >
            <div className="afs-content-inner">
              <p className="afs-item-description">{feature.description}</p>
              
              {/* Mobile View Image Injection */}
              <div className="afs-mobile-img">
                <img src={feature.image} alt={feature.title} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
