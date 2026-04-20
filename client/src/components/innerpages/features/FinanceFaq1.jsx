 

import React, { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "How does AI receipt OCR work in The Eazy CRM?",
    answer:
      "When an employee uploads a receipt photo, Zuno AI's Receipt OCR Agent automatically extracts the amount, date, merchant name, and tax details — pre-filling the expense form so the employee only needs to confirm.",
  },
  {
    id: 2,
    question: "Can I set spending budgets per department?",
    answer:
      "Yes. The Eazy CRM lets you set budgets per department, project, or expense category. The system tracks spending in real time and alerts when approaching or exceeding a budget.",
  },
  {
    id: 3,
    question: "Does The Eazy CRM support multi-level expense approvals?",
    answer:
      "Yes. Approval chains can be configured by expense amount, category, or department — routing each expense to the appropriate approvers in sequence.",
  },
  {
    id: 4,
    question: "Can employees submit trip advance requests?",
    answer:
      "Yes. Employees can submit trip advance requests linked to a business trip itinerary. Once approved, the advance is recorded and settled against actual trip expenses on return.",
  },
  {
    id: 5,
    question: "How does duplicate expense detection work?",
    answer:
      "The Eazy CRM checks submitted expenses against existing records for the same amount, date, and merchant. Potential duplicates are flagged for manager review before approval.",
  },
];

const FinanceFaq1 = () => {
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
          Everything you need to know about accounting and finance in The Eazy
          CRM. Can't find an answer? Reach out to our team.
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
              className={`PM-Faq-item${isOpen ? " PM-Faq-item--open" : ""}`}
              style={{ "--delay": `${index * 60}ms` }}
            >
              <button
                className="PM-Faq-question"
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <span className="PM-Faq-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && <p className="PM-Faq-answer">{faq.answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FinanceFaq1;
