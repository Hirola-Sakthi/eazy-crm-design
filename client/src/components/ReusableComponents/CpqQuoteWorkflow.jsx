import React, { useState } from "react";
import "../ReusableComponentsCss/CpqQuoteWorkflow.css";
2

const CpqQuoteWorkflow = ({
  badgeText,
  titleHighlight,
  titleText,
  description,
  featureHeader,
  featureSubText,
  features = [],
  reverse = false,
}) => {
  const [active, setActive] = useState(features[0] || null);

  return (
    <section className="cpq-quote-workflow">
      <div className="cpq-quote-workflow__container">
        {(titleHighlight || titleText) && (
          <div className="cpq-quote-workflow__header">
            {badgeText && (
              <div className="d-flex align-items-center justify-center">
                <div className="cstack gap-1 py-1 px-2 border rounded-pill">
                  <span className="d-inline-block w-4px h-4px rounded-circle bg-primary dark:bg-secondary" />
                  <span className="fs-8 fw-bold text-uppercase text-black">
                    {badgeText}
                  </span>
                </div>
              </div>
            )}

            <h2 className="cpq-quote-workflow__title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {titleHighlight}
              </span>{" "}
              {titleText}
            </h2>

            {description && (
              <p className="cpq-quote-workflow__desc">{description}</p>
            )}
          </div>
        )}
        {features.length > 0 && (
          <div
            className={`cpq-quote-workflow__content ${
              reverse ? "reverse" : ""
            }`}
          >
            <div className="cpq-quote-workflow__features">
              {(featureHeader || featureSubText) && (
                <div className="cpq-quote-workflow__features-header">
                  {featureHeader && (
                    <h3 className="cpq-quote-workflow__features-title">
                      {featureHeader}
                    </h3>
                  )}
                  {featureSubText && (
                    <p className="cpq-quote-workflow__features-desc">
                      {featureSubText}
                    </p>
                  )}
                </div>
              )}

              {features.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className={`cpq-feature-card ${
                      active?.id === item.id ? "active" : ""
                    }`}
                    onClick={() => setActive(item)}
                  >
                    <div className="cpq-feature-card__icon">
                      {Icon && <Icon size={22} />}
                    </div>
                    <div className="cpq-feature-card__text">
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            {active?.image && (
              <div className="cpq-quote-workflow__image">
                <img src={active.image} alt={active.title} />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default CpqQuoteWorkflow;