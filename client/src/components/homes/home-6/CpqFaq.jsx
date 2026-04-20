import React, { useState } from "react";

const faqData = [
  {
    question: "What is CPQ software and does my business need it?",
    answer:
      "CPQ (Configure-Price-Quote) software helps sales teams build accurate quotes for complex or configurable products. If your products have variants, volume pricing, or custom configurations, CPQ significantly reduces quoting time and pricing errors.",
  },
  {
    question: "Can I set different prices for different customers in The Eazy CRM CPQ?",
    answer:
      "Yes. The Eazy CRM supports customer-specific pricing agreements and segment-based pricing rules. You can set a unique price list for any customer or group.",
  },
  {
    question: "Does The Eazy CRM CPQ support approval workflows for discounts?",
    answer:
      "Yes. You can configure approval workflows that trigger when a discount exceeds a set threshold or when a deal value crosses a defined limit — ensuring management review before quotes go out.",
  },
  {
    question: "Can CPQ quotes convert directly to invoices?",
    answer:
      "Yes. Approved CPQ quotes can be converted to sales orders and then to GST-compliant invoices in one click — with all product and pricing data carried through automatically.",
  },
  {
    question: "Does The Eazy CRM CPQ work with product bundles?",
    answer:
      "Yes. You can create product bundles with fixed pricing, component-sum pricing, or discount-based pricing. Bundle availability checks component stock automatically before the quote is issued.",
  },
];

const CpqFaq = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const defaultSectionContent = {
    titleHighlight: "Frequently",
  };
  const sectionContent = defaultSectionContent;

  return (
    <section className="deal-management-faq">
      <div className="deal-management-faq-container">
        <h2 className="deal-management-faq-title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
          Asked Questions
        </h2>
        <p className="deal-management-faq-description">
          Have questions? We’ve answered the most common ones to help you get
          started with confidence.
        </p>
        <div className="deal-management-faq-list">
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`deal-management-faq-item ${
                activeIndex === index ? "active" : ""
              }`}
            >
              <button
                className="deal-management-faq-question"
                onClick={() => toggleFaq(index)}
              >
                <span>{item.question}</span>
                <span className="deal-management-faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              <div className="deal-management-faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CpqFaq;
