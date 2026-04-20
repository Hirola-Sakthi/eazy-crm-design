import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './AccordionFaq.css';

const AccordionFaq = ({ faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="accordion-faq-container container">
      <div className="global-accordion-wrapper">
        {faqs.map((faq, idx) => (
          <motion.div 
            key={idx} 
            className={`global-accordion-pill ${openIndex === idx ? 'global-pill-active' : ''}`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
          >
            <button
              className="global-accordion-header"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              aria-expanded={openIndex === idx}
            >
              <span className="global-accordion-question-text">{faq.question}</span>
              <motion.div 
                className="global-accordion-icon-box"
                animate={{ rotate: openIndex === idx ? 180 : 0, backgroundColor: openIndex === idx ? 'rgb(19, 56, 190)' : 'rgba(19, 56, 190, 0.08)' , color: openIndex === idx ? '#fff' : 'rgb(19, 56, 190)' }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <ChevronDown size={18} />
              </motion.div>
            </button>
            
            <AnimatePresence initial={false}>
              {openIndex === idx && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 250, damping: 25 }}
                  className="global-accordion-collapse"
                >
                  <div className="global-accordion-answer-inner">
                    <p className="global-accordion-answer-text">{faq.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AccordionFaq;
