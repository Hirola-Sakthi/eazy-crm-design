import React from "react";

import SmallImg from "/assets/images/common/collaboration-small-img.svg";
import LargeImg from "/assets/images/common/collaboration-big-img.avif";

export default function ContactManagementEight() {
  const defaultSectionContent = {
    titleHighlight: "Dynamic",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="contact-management-eight-section">
      <div className="contact-management-eight-container">
        <div className="contact-management-eight-row">
          <div className="contact-management-eight-images">
            <img
              src={SmallImg}
              alt="Small visual"
              className="contact-management-eight-img-small"
            />
            <img
              src={LargeImg}
              alt="Large visual"
              className="contact-management-eight-img-large"
            />
          </div>
          <div className="contact-management-eight-content">
            <h2 className="contact-management-eight-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              Pricing That Protects Margins
            </h2>

            <ul className="contact-management-eight-feature-list">
              <li>
                <strong>Pricing Rules</strong>: Volume pricing,
                customer-specific, and tiered pricing
              </li>
              <li>
                <strong>Dynamic Pricing Engine</strong>: Real-time calculation
                based on rules and market price
              </li>
              <li>
                <strong>Discount Management</strong>: Percentage, fixed, tiered
                volume, and promotional discounts
              </li>
              <li>
                <strong>Customer Discounts</strong>: Per-customer or segment
                pricing agreements
              </li>
              <li>
                <strong>Seasonal Pricing</strong>: Time-based pricing for
                seasonal demand
              </li>
              <li>
                <strong>Promotional Campaigns</strong>: Time-bound pricing with
                campaign tracking
              </li>
            </ul>

            {/* <div className="contact-management-eight-buttons">
              <button className="contact-management-eight-primary-btn">
                Get Started{" "}
                <i className="icon icon-narrow unicon-arrow-right fw-bold" />
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
