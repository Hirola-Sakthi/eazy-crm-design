 import React, { useState } from 'react';
 
const faqs = [
  {
    id: 1,
    question: 'What is three-way matching and does The Eazy CRM support it?',
    answer:
      "Three-way matching verifies that a vendor's invoice matches both the original purchase order and the goods receipt note before payment is approved. The Eazy CRM performs this matching automatically, flagging discrepancies for review.",
  },
  {
    id: 2,
    question: 'Can I set approval workflows for purchase orders?',
    answer:
      'Yes. The Eazy CRM supports multi-level PO approval workflows configured by purchase amount, vendor, or product category — ensuring the right authority approves each purchase.',
  },
  {
    id: 3,
    question: 'Does The Eazy CRM support blanket purchase orders?',
    answer:
      'Yes. Blanket POs allow you to set up long-term agreements with vendors. Individual release orders are raised against the blanket, with automatic tracking of quantities and values consumed.',
  },
  {
    id: 4,
    question: 'How does purchase data connect to inventory?',
    answer:
      'When a goods receipt note (GRN) is approved in The Eazy CRM, inventory levels update automatically for the received items — no manual stock entry required.',
  },
  {
    id: 5,
    question: 'Can I track vendor performance in The Eazy CRM?',
    answer:
      'Yes. The Eazy CRM tracks delivery timeliness, quality acceptance rates, and price variance per vendor — giving procurement teams data to negotiate better terms.',
  },
];

const PurchaseManagementFaq = () => {
  const [openId, setOpenId] = useState(faqs[0].id);

  const toggle = (id) => {
    if (id !== openId) setOpenId(id);
  };

  return (
    <section className="PM-Faq-section">
      <div className="PM-Faq-left">
        <p className="PM-Faq-eyebrow">Support</p>
        <h2 className="PM-Faq-heading">Frequently Asked Questions</h2>
        <p className="PM-Faq-subtext">
          Everything you need to know about purchase management in The Eazy CRM.
          Can't find an answer? Reach out to our team.
        </p>
        <a href="#contact" className="PM-Faq-contact-btn">
          Contact us
        </a>
      </div>

      <div className="PM-Faq-right">
        {faqs.map((faq, index) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`PM-Faq-item${isOpen ? ' PM-Faq-item--open' : ''}`}
              style={{ '--delay': `${index * 60}ms` }}
            >
              <button
                className="PM-Faq-question"
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <span className="PM-Faq-icon" aria-hidden="true">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <p className="PM-Faq-answer">{faq.answer}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PurchaseManagementFaq;