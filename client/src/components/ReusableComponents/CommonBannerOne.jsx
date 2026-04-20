import React from "react";
import "../ReusableComponentsCss/CommonBannerOne.css";

export default function CommonBannerOne({
  titleHighlight = "",
  title = "",
  showTopPill = false,
  topPillText = "",
  description = "",
  features = [],
  primaryButton = {
    show: true,
    text: "Start Your Free Trial",
    showArrow: true,
  },
  showPlayButton = false,
  playButtonIcon = null,
  playButtonText = "Watch a Video",
  showTextButton = false,
  textButtonText = "See CRM Features",
  showGuaranteeText = false,
  guaranteeText = "",
  bannerImage = null,
  imageStyle = "default",
}) {
  return (
    <section className="common-banner-one-section">
      <div className="common-banner-one-wrap">
        <div className="common-banner-one-content">
          {showTopPill && (
            <div className="d-flex align-items-center justify-center mb-3">
              <div className="cstack gap-1 py-1 px-2 border rounded-pill">
                <span className="d-inline-block w-4px h-4px rounded-circle bg-primary dark:bg-secondary" />
                <span className="fs-8 fw-bold text-uppercase text-black">
                  {topPillText}
                </span>
              </div>
            </div>
          )}
          <h2 className="common-banner-one-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {titleHighlight}
            </span>{" "}
            {title}
          </h2>

          {description && (
            <p className="common-banner-one-description">{description}</p>
          )}
          {features.length > 0 && (
            <div className="common-banner-one-features-list">
              {features.map((item, index) => (
                <div className="common-banner-one-feature-item" key={index}>
                  <div className="common-banner-one-feature-icon">
                    <span>
                      <img src={item.icon} alt={item.label} />
                    </span>
                  </div>
                  <p>{item.label}</p>
                </div>
              ))}
            </div>
          )}
          <div className="common-banner-one-banner-buttons">
            {primaryButton.show && (
              <button className="common-banner-one-primary-btn">
                {primaryButton.text}
                {primaryButton.showArrow && (
                  <i className="icon icon-narrow unicon-arrow-right fw-bold" />
                )}
              </button>
            )}
            {showPlayButton && (
              <button className="common-banner-one-secondary-btn">
                <span className="common-banner-one-circle-border">
                  <img src={playButtonIcon} alt="Play Icon" />
                </span>
                {playButtonText}
              </button>
            )}
            {showTextButton && (
              <button className="common-banner-one-unborder-btn">
                {textButtonText}
                <i className="icon icon-narrow unicon-arrow-right fw-bold" />
              </button>
            )}
          </div>
          {showGuaranteeText && (
            <p className="common-banner-one-guarantee-subtitle">
              {guaranteeText}
            </p>
          )}
          {bannerImage && (
            <div
              className={`common-banner-one-banner-image ${
                imageStyle === "style2"
                  ? "common-banner-one-image-style2"
                  : imageStyle === "style3"
                    ? "common-banner-one-image-style3"
                    : ""
              }`}
            >
              <img src={bannerImage} alt="Banner" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
