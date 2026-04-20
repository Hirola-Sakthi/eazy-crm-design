import React from "react";
import featureIcon1 from "/assets/images/common/smarter-banner-icon-1.png";
import featureIcon2 from "/assets/images/common/smarter-banner-icon-2.png";
import featureIcon3 from "/assets/images/common/smarter-banner-icon-3.png";
import PlayIcon from "/assets/images/common/smarter-banner-icon-4.png";
import bannerImage from "/assets/images/common/smarter-banner-main-img.webp";

export default function ChurnPredictionOne() {
  const defaultSectionContent = {
    titleHighlight: "Configure,",
  };
  const sectionContent = defaultSectionContent;

  return (
    <section className="churn-prediction-one-section">
      <div className="churn-prediction-one-wrap">
        <div className="churn-prediction-one-content">
          <h2 className="churn-prediction-one-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              A {sectionContent.titleHighlight}
            </span>{" "}
           Price, Quote —  Faster Deals with CPQ
          </h2>

          <p className="churn-prediction-one-description">
            Complex products and custom pricing slow down deals. The Eazy CRM's CPQ module guides your sales team through product configuration, applies the right pricing rules automatically, and generates professional quotes with approval workflows — so deals move faster and margins stay protected.
          </p>
          <div className="churn-prediction-one-features-list">
            <div className="churn-prediction-one-feature-item">
              <div className="churn-prediction-one-feature-icon">
                <span>
                  <img src={featureIcon1} alt="Feature 1" />
                </span>
              </div>
              <p>Database power</p>
            </div>
            <div className="churn-prediction-one-feature-item">
              <div className="churn-prediction-one-feature-icon">
                <span>
                  <img src={featureIcon2} alt="Feature 2" />
                </span>
              </div>
              <p>Spreadsheet ease</p>
            </div>
            <div className="churn-prediction-one-feature-item">
              <div className="churn-prediction-one-feature-icon">
                <span>
                  <img src={featureIcon3} alt="Feature 3" />
                </span>
              </div>
              <p>AI brains</p>
            </div>
          </div>

          <div className="churn-prediction-one-banner-buttons">
            <button className="churn-prediction-one-primary-btn">
              Start Your Free Trial{" "}
              <i className="icon icon-narrow unicon-arrow-right fw-bold" />
            </button>

            <button className="churn-prediction-one-secondary-btn">
              <span className="churn-prediction-one-circle-border">
                <img src={PlayIcon} alt="Play Icon" />
              </span>
              Watch a Video
            </button>
          </div>

          <div className="churn-prediction-one-banner-image">
            <img src={bannerImage} alt="Banner" />
          </div>
        </div>
      </div>
    </section>
  );
}
