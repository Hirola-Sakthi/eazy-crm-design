import React from 'react';
import { motion } from 'framer-motion';
import './GridFaqCards.css';

const GridFaqCards = ({ faqs = [] }) => {
  return (
    <div className="global-faq-grid-container container">
      <div className="global-faq-grid-row">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            className="faq-grid-item"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ 
              type: "spring",
              stiffness: 100,
              damping: 20,
              delay: i * 0.1 
            }}
          >
            <motion.div 
              className="global-faq-grid-card"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="global-faq-grid-icon-box">
                {faq.icon ? (
                  typeof faq.icon === 'string' ? faq.icon : React.cloneElement(faq.icon, { size: 24 })
                ) : "?"}
              </div>
              <h4 className="global-faq-grid-title">{faq.question}</h4>
              <p className="global-faq-grid-answer">{faq.answer}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GridFaqCards;
