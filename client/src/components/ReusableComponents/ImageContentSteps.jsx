import React from "react";
import "../ReusableComponentsCss/ImageContentSteps.css";


const ImageContentSteps = ({
  titleHighlight,
  titleMain,
  description,
  steps = [],
  image,
  imageAlt = "Process image",
  reverse = false,
}) => {
  return (
    <section className="image-content-steps">
      <div
        className={`image-content-steps__container ${
          reverse ? "image-content-steps__container--reverse" : ""
        }`}
      >
        <div className="image-content-steps__content">
          <h2 className="image-content-steps__title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
               {titleHighlight}
            </span>{" "}
            {titleMain}
          </h2>
         {description && (
            <p className="image-content-steps__desc">{description}</p>
          )}

          <div className="image-content-steps__steps">
            {steps.map((step, index) => (
              <div className="image-content-steps__step" key={index}>
                <div className="image-content-steps__step-index">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="image-content-steps__step-content">
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="image-content-steps__image-wrapper">
          <img
            src={image}
            alt={imageAlt}
            className="image-content-steps__image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default ImageContentSteps;