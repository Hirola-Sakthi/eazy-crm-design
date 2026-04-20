import React from "react";
import "../ReusableComponentsCss/ContentCardsScroll.css";


const ContentCardsScroll = ({
  titleHighlight,
  titleText,
  description,
  image,
  scrollCardsUp = [],
  scrollCardsDown = [],
}) => {
  return (
    <section className="content-cards-scroll">
      <div className="content-cards-scroll__container">
        <div className="content-cards-scroll__left">
          <h2>
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {titleHighlight}
            </span>{" "}
            {titleText}
          </h2>

          <p>{description}</p>

          {image && (
            <img src={image.src} alt={image.alt || "Section visual"} />
          )}
        </div>
        <div className="content-cards-scroll__scroll">
          <div className="content-cards-scroll__scroll-track content-cards-scroll-scroll-up">
            {[...scrollCardsUp, ...scrollCardsUp].map((item, i) => (
              <div className="content-cards-scroll-card" key={`up-${i}`}>
                <div className="content-cards-scroll-card-icon">
                  <item.icon size={20} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="content-cards-scroll__scroll">
          <div className="content-cards-scroll__scroll-track content-cards-scroll-scroll-down">
            {[...scrollCardsDown, ...scrollCardsDown].map((item, i) => (
              <div className="content-cards-scroll-card" key={`down-${i}`}>
                <div className="content-cards-scroll-card-icon">
                  <item.icon size={20} />
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentCardsScroll;