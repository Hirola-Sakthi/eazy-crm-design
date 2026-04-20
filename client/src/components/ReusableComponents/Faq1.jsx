 import React, { useState } from "react";

// ─────────────────────────────────────────────
//  FaqSection — unified component
//  Props:
//    variant        "split" | "centered"   (default: "split")
//    faqs           Array<{ id, question, answer }>
//    eyebrow        string  (split only)
//    heading        string
//    subtext        string
//    titleHighlight string  (centered only — highlighted word in heading)
//    contactLabel   string  (split only)
//    contactHref    string  (split only)
//    allowCollapse  bool    (split only — allow closing open item)
//    defaultOpenId  any     (split only — id of item open by default)
//    className      string
//    style          object
// ─────────────────────────────────────────────

const FaqSection = ({
  variant = "split",

  faqs = [],

  // shared
  heading = "Frequently Asked Questions",
  subtext,
  className = "",
  style = {},

  // split-only
  eyebrow = "Support",
  contactLabel = "Contact us",
  contactHref = "#contact",
  allowCollapse = false,
  defaultOpenId = null,

  // centered-only
  titleHighlight = "Frequently",
}) => {
  const initialOpen =
    variant === "split"
      ? defaultOpenId ?? (faqs[0]?.id ?? null)
      : null;

  const [openId, setOpenId] = useState(initialOpen);

  const toggle = (id) => {
    if (variant === "split" && !allowCollapse) {
      setOpenId(id !== openId ? id : openId);
    } else {
      setOpenId((prev) => (prev === id ? null : id));
    }
  };

  if (variant === "centered") {
    // ── Build heading with highlighted first word ──────────────────────────
    const rest = heading.replace(titleHighlight, "").trim();

    return (
      <section
        className={`faqc-section${className ? ` ${className}` : ""}`}
        style={style}
      >
        <div className="faqc-container">
          <h2 className="faqc-title">
            <span className="faqc-highlight">{titleHighlight}</span>{" "}
            {rest}
          </h2>
          {subtext && <p className="faqc-desc">{subtext}</p>}

          <div className="faqc-list">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`faqc-item${isOpen ? " active" : ""}`}
                >
                  <button
                    className="faqc-btn"
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <span className="faqc-ico">{isOpen ? "−" : "+"}</span>
                  </button>
                  <div className="faqc-body">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // ── Split variant (default) ──────────────────────────────────────────────
  return (
    <section
      className={`faq1-section${className ? ` ${className}` : ""}`}
      style={style}
    >
      {/* Left panel */}
      <div className="faq1-left">
        {eyebrow && <p className="faq1-eyebrow">{eyebrow}</p>}
        <h2 className="faq1-heading">{heading}</h2>
        {subtext && <p className="faq1-subtext">{subtext}</p>}
        {contactHref && (
          <a href={contactHref} className="faq1-contact-btn">
            {contactLabel}
          </a>
        )}
      </div>

      {/* Right panel */}
      <div className="faq1-right">
        {faqs.map((faq, index) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`faq1-item${isOpen ? " faq1-item--open" : ""}`}
              style={{ "--delay": `${index * 60}ms` }}
            >
              <button
                className="faq1-question"
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <span className="faq1-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              <div className="faq1-answer-wrap">
                <p className="faq1-answer">{faq.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FaqSection;