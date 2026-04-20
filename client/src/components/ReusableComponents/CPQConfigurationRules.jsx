import React from "react";
import "../ReusableComponentsCss/CPQConfigurationRules.css";

const CPQConfigurationRules = ({
  titleHighlight,
  titleMain,
  description,
  cards = [],
}) => {
  return (
    <section className="cpq-configuration-rules">
      <div className="cpq-configuration-rules-container">
        <div className="cpq-configuration-rules-header">
          <div className="cpq-configuration-rules-header-row">
            <h2 className="cpq-configuration-rules-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {titleHighlight}
              </span>{" "}
              {titleMain}
            </h2>

            {description && (
              <p className="cpq-configuration-rules-desc">{description}</p>
            )}
          </div>
        </div>

        <div className="cpq-configuration-rules-cards">
          {cards.map((card, index) => (
            <div className="cpq-configuration-rules-card" key={index}>
              <span className={`cpq-configuration-rules-dot ${card.color}`} />
              <h4>{card.title}</h4>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CPQConfigurationRules;