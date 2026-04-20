import React, { useState } from "react";

const faqData = [
  {
    question: "Can I create multiple sales pipelines in The Eazy CRM???",
    answer:
      "Yes. The Eazy CRM supports unlimited pipelines. You can create separate pipelines for different teams, products, regions, or sales motions — each with its own custom stages.",
  },
  {
    question: "How does revenue forecasting work in The Eazy CRM?",
    answer:
      "The Eazy CRM calculates a weighted forecast by multiplying each deal's value by its stage win probability. The total gives you a real-time expected revenue number for any time period.",
  },
  {
    question: "Can I track expected vs actual close dates?",
    answer:
      "Yes. Every deal has an expected close date field. The Eazy CRM tracks variance between expected and actual close dates, helping managers identify deals running over schedule.",
  },
  {
    question: "Is there an approval workflow for high-value deals?",
    answer:
      "Yes. The Deal Request feature lets you configure approval workflows for deals above a certain value or in specific stages — ensuring management review before commitment.",
  },
  {
    question: "Can I convert a won deal directly into an invoice?",
    answer:
      "Yes. Once a deal is marked won, The Eazy CRM allows one-click conversion to a GST-compliant sales invoice with all deal details pre-populated.",
  },
];

const ContactManagementFaq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const defaultSectionContent = {
    titleHighlight: "Frequently",
  };
  const sectionContent = defaultSectionContent;

  return (
    <section className="contact-management-faq">
      <div className="contact-management-faq-container">
        <h2 className="contact-management-faq-title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
          Asked Questions
        </h2>
        <p className="contact-management-faq-description">
          Have questions? We’ve answered the most common ones to help you get
          started with confidence.
        </p>
        <div className="contact-management-faq-list">
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`contact-management-faq-item ${
                activeIndex === index ? "active" : ""
              }`}
            >
              <button
                className="contact-management-faq-question"
                onClick={() => toggleFaq(index)}
              >
                <span>{item.question}</span>
                <span className="contact-management-faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              <div className="contact-management-faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactManagementFaq;
