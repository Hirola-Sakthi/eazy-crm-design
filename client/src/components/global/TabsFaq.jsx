import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, HelpCircle } from 'lucide-react';
import './TabsFaq.css';

const TabsFaq = ({ categories = [] }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="global-tabs-faq-container container">
      <div className="global-tabs-nav-wrapper">
        <div className="global-tabs-nav">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className={`global-tab-nav-item ${activeTab === idx ? 'active' : ''}`}
              onClick={() => setActiveTab(idx)}
            >
              {activeTab === idx && (
                <motion.div
                  layoutId="activeTab"
                  className="global-tab-active-bg"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="global-tab-nav-text">{cat.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="global-tab-content-area">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="global-tab-faq-list"
          >
            {categories[activeTab]?.faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="global-tab-faq-card"
              >
                <div className="global-faq-global-card-icon">
                  <HelpCircle size={20} />
                </div>
                <div className="global-faq-card-body">
                  <h4 className="global-faq-question">{faq.question}</h4>
                  <p className="global-faq-answer">{faq.answer}</p>
                </div>
                <div className="global-faq-card-arrow">
                  <ChevronRight size={18} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default TabsFaq;
