import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import './MinimalistFaq.css';

const MinimalistFaq = ({ faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="global-minimalist-faq-wrapper">
      <div className="global-minimalist-faq-list">
        {faqs.map((faq, idx) => (
          <motion.div
            key={idx}
            className={`global-minimalist-faq-item ${openIndex === idx ? 'global-item-active' : ''}`}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.08, duration: 0.5 }}
          >
            <button
              className="global-minimalist-faq-trigger"
              onClick={() => toggleAccordion(idx)}
              aria-expanded={openIndex === idx}
            >
              <span className="global-minimalist-global-faq-question">{faq.question}</span>
              <div className="global-minimalist-faq-icon-wrapper">
                <motion.div
                  animate={{ rotate: openIndex === idx ? 45 : 0, color: openIndex === idx ? "rgb(19, 56, 190)" : "#4a5568" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="global-minimalist-icon-container"
                >
                  <Plus size={22} strokeWidth={2.5} />
                </motion.div>
              </div>
            </button>

            <AnimatePresence initial={false}>
              {openIndex === idx && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                  className="global-minimalist-faq-content"
                >
                  <div className="global-minimalist-faq-answer-inner">
                    <p className="global-minimalist-global-faq-answer">{faq.answer}</p>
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

export default MinimalistFaq;
