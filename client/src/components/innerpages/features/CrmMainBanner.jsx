import { Play } from "lucide-react";
import React from "react";

export default function CrmMainBanner() {
  const defaultSectionContent = {
    titleHighlight: "One Platform",
  };
  const sectionContent = defaultSectionContent;

  return (
    <section className="crm-main-banner-section">
      <div className="crm-main-banner-container">
        <div className="crm-main-banner-card">
          <div className="crm-main-banner-col crm-main-banner-col-wide crm-main-banner-logo">
            <img
              src="/assets/images/common/theEazy/footer-main-logo.svg"
              alt="HR logo"
            />
          </div>

          <div className="crm-main-banner-col">
            <p>India-First Compliance</p>
          </div>

          <div className="crm-main-banner-play-pill">
            <span className="crm-main-banner-play-icon">
              <Play size={14} />
            </span>
            <span className="crm-main-banner-play-text">Play video</span>
          </div>
        </div>

        <div className="crm-main-banner-content">
          <h1>
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
            Built to Run Your Entire Business
          </h1>
          <p>
            The Eazy CRM replaces your disconnected stack with a single
            AI-powered platform built for Indian businesses.
          </p>
        </div>

        <div className="crm-main-banner-buttons">
          <button className="crm-main-banner-btn-primary crm-main-banner-btn-with-arrow">
            Sign up for free trial
            <i className="icon icon-narrow unicon-arrow-right fw-bold" />
          </button>

          <button className="crm-main-banner-btn-secondary">
            Request a demo
          </button>
        </div>

        <p className="crm-main-banner-trusted">
          Trusted by 500+ Growing Businesses
        </p>

        <div className="crm-main-banner-brand-logos">
          <img src="/assets/images/common/hr-section-partner-1.svg" alt="brand" />
          <img src="/assets/images/common/hr-section-partner-2.svg" alt="brand" />
          <img src="/assets/images/common/hr-section-partner-3.png" alt="brand" />
          <img src="/assets/images/common/hr-section-partner-4.svg" alt="brand" />
          <img src="/assets/images/common/hr-section-partner-5.png" alt="brand" />
        </div>
      </div>
    </section>
  );
}