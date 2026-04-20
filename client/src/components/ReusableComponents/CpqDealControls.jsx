import React from "react";
import "../ReusableComponentsCss/CpqDealControls.css";

const CpqDealControls = ({
  titleHighlight,
  title,
  description1,
  description2,
  buttonText,
  cards = [],
  reverse = false,
}) => {
  return (
    <section className="cpq-deal-controls">
      <div
        className={`cpq-deal-controls-container ${reverse ? "reverse" : ""}`}
      >
        {/* CARDS */}
        <div className="cpq-deal-controls-cards">
          {cards.map((item, index) => (
            <div className="cpq-deal-controls-card" key={index}>
              <div className="cpq-deal-controls-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CONTENT */}
        <div className="cpq-deal-controls-content">
          <h2 className="cpq-section-three__title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {titleHighlight}
            </span>{" "}
            {title}
          </h2>

          <p>{description1}</p>
          <p>{description2}</p>

          {buttonText && (
            <button className="cpq-deal-controls-btn">
              {buttonText}
              <i className="icon icon-narrow unicon-arrow-right fw-bold" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default CpqDealControls;