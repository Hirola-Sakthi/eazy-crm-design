import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';


const FormsAndLandingPagesFaq = ({ faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="accordion-faq-container container">
      <div className="accordion-wrapper">
        {faqs.map((faq, idx) => (
          <motion.div 
            key={idx} 
            className={`accordion-pill ${openIndex === idx ? 'pill-active' : ''}`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
          >
            <button
              className="accordion-header"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              aria-expanded={openIndex === idx}
            >
              <span className="accordion-question-text">{faq.question}</span>
              <motion.div 
                className="accordion-icon-box"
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
                  className="accordion-collapse"
                >
                  <div className="accordion-answer-inner">
                    <p className="accordion-answer-text">{faq.answer}</p>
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

export default FormsAndLandingPagesFaq;
