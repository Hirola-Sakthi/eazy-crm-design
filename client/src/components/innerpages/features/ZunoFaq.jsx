
 import React, { useState } from 'react';

const faqs = [
  {
    id: 1,
    question: "Does The Eazy CRM support e-invoicing as per Indian GST law?",
    answer:
      "Yes. The Eazy CRM integrates with IRP (Invoice Registration Portal) to generate IRNs and QR codes for e-invoices as required under GST rules for eligible businesses.",
  },
  {
    id: 2,
      question: "Can I create recurring invoices for subscription-based billing?",
    answer:
      "Yes. Set up recurring invoices on any schedule — weekly, monthly, quarterly, or yearly. The Eazy CRM auto-generates and sends invoices on the scheduled date.",
  },
  {
    id: 3,
     question: "Does The Eazy CRM support multi-currency invoicing?",
    answer:
      "Yes. The Eazy CRM supports multi-currency invoicing with automatic exchange rate conversion. INR is the primary currency with full support for USD, EUR, GBP, and other currencies.",
  },
  {
    id: 4,
    question: "Can I customise invoice templates with my company branding?",
    answer:
      "Yes. The Eazy CRM provides fully customisable invoice templates. Add your logo, brand colours, custom fields, payment terms, and footer notes.",
  },
  {
    id: 5,
    question: "How does The Eazy CRM handle sales returns and credit notes?",
    answer:
      "The Eazy CRM lets you raise credit notes against any invoice in a few clicks. Credit notes are linked back to the original invoice, update your receivables automatically, and remain fully GST-compliant.",
  },
];

const  ZunoFaq = () => {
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
          Everything you need to know about accounting and finance in The Eazy CRM.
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

export default ZunoFaq;

