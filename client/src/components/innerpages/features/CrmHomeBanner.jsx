import { Play } from "lucide-react";
import React from "react";

export default function CrmHomeBanner() {
  const defaultSectionContent = {
    titleHighlight: "One Platform",
  };
  const sectionContent = defaultSectionContent;

  return (
    <section className="crm-home-one-section">
      <div className="crm-home-one-container">
        <div className="crm-home-one-card">
          <div className="crm-home-one-col crm-home-one-col-wide crm-home-one-logo">
            <img
              src="/assets/images/common/theEazy/footer-main-logo.svg"
              alt="HR logo"
            />
          </div>

          <div className="crm-home-one-col">
            <p>India-First Compliance</p>
          </div>

          <div className="crm-home-one-play-pill">
            <span className="crm-home-one-play-icon">
              <Play size={14} />
            </span>
            <span className="crm-home-one-play-text">Play video</span>
          </div>
        </div>

        <div className="crm-home-one-content">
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

        <div className="crm-home-one-buttons">
          <button className="crm-home-one-btn-primary crm-home-one-btn-with-arrow">
            Sign up for free trial
            <i className="icon icon-narrow unicon-arrow-right fw-bold" />
          </button>

          <button className="crm-home-one-btn-secondary">
            Request a demo
          </button>
        </div>

        <p className="crm-home-one-trusted">
          Trusted by 500+ Growing Businesses
        </p>

        <div className="crm-home-one-brand-logos">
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