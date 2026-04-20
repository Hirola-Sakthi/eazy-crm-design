import React from "react";
import { CheckCircle } from "lucide-react";
import "../ReusableComponentsCss/DealPipelineOverview.css";


const DealPipelineOverview = ({
  titleHighlight,
  titleMain,
  description,
  features = [],
  image,
  imageAlt = "Pipeline overview",
  reverse = false,
}) => {
  return (
    <section className="deal-pipeline-overview-section">
      <div
        className={`deal-pipeline-overview-container ${
          reverse ? "deal-pipeline-overview-container--reverse" : ""
        }`}
      >
        {/* Content */}
        <div className="deal-pipeline-overview-first-column">
          <div className="deal-pipeline-overview-top-content">
            <h2 className="deal-pipeline-overview-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {titleHighlight}
              </span>{" "}
              {titleMain}
            </h2>

            {description && (
              <p className="deal-pipeline-overview-desc">{description}</p>
            )}
          </div>

          <div className="deal-pipeline-overview-bottom-content">
            {features.map((item, index) => (
              <div className="deal-pipeline-overview-feature" key={index}>
                <CheckCircle className="deal-pipeline-overview-icon" />
                <span>
                  <strong>{item.title}:</strong> {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="deal-pipeline-overview-second-column">
          <div className="deal-pipeline-overview-main-img">
            <img
              src={image}
              alt={imageAlt}
              className="deal-pipeline-overview-banner-img"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DealPipelineOverview;