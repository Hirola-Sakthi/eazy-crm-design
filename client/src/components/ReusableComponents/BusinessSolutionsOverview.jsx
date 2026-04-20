import React from "react";
import { Play } from "lucide-react";
import "../ReusableComponentsCss/BusinessSolutionsOverview.css";

const BusinessSolutionsOverview = ({
  badgeText = "Solutions",
  titleHighlight,
  titleLine1,
  titleLine2,
  description,
  cards = [],
  showPlay = false,
  playText = "Watch Overview",
  bgText,
  reverse = false,
}) => {
  return (
    <section className="business-solutions-overview">
      <div className="business-solutions-overview__container">
        <div
          className={`business-solutions-overview__grid ${
            reverse ? "business-solutions-overview__grid--reverse" : ""
          }`}
        >
          <div className="business-solutions-overview__content">
            {badgeText && (
              <div className="d-flex align-items-center">
                <div className="cstack gap-1 py-1 px-2 border rounded-pill">
                  <span className="d-inline-block w-4px h-4px rounded-circle bg-primary dark:bg-secondary" />
                  <span className="fs-8 fw-bold text-uppercase text-black">
                    {badgeText}
                  </span>
                </div>
              </div>
            )}

            <h2 className="business-solutions-overview__title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {titleHighlight}
              </span>{" "}
              {titleLine1}
              <br />
              {titleLine2}
            </h2>

            {description && (
              <p className="business-solutions-overview__desc">{description}</p>
            )}
            {showPlay && (
              <div className="business-solutions-overview__play">
                <button className="business-solutions-overview__play-btn">
                  <Play size={18} />
                </button>
                <span>{playText}</span>
              </div>
            )}
            {bgText && (
              <span className="business-solutions-overview__bg-text">
                {bgText}
              </span>
            )}
          </div>
          <div className="business-solutions-overview__cards">
            {cards.map((card, i) => (
              <div
                key={i}
                className={`business-solutions-overview__card ${
                  card.dark ? "dark" : ""
                }`}
              >
                <div className="business-solutions-overview__card-icon">
                  {card.icon}
                </div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessSolutionsOverview;
