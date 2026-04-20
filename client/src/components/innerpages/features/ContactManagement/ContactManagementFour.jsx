import React from "react";
import Image1 from "/assets/images/common/more-flexible-main-img.png";

export default function ContactManagementFour() {
  const sectionContent = {
    titleHighlight: "Configure",
  };

  return (
    <section className="contact-management-four-section">
      <div className="contact-management-four-container">
        {/* LEFT CONTENT */}
        <div className="contact-management-four-first-content">
          <div className="contact-management-four-top-content">
            <h2 className="contact-management-four-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              Products the Right Way — Every Time
            </h2>

            <p className="contact-management-four-desc">
              Transform your team's potential into performance. Witness the real
              results that our tool brings to the table, amplifying collaboration
              and productivity.
            </p>
          </div>
          
          <ul className="contact-management-four-list">
            <li>
              <strong>Configuration Rules</strong>:Product compatibility matrix
              and dependency validation
            </li>
            <li>
              <strong>Configuration Engine</strong>:Guided product configuration
              with step-by-step wizard
            </li>
            <li>
              <strong>Configuration Templates</strong>:Save and reuse common
              configurations
            </li>
            <li>
              <strong>Product Bundles</strong>:Build bundles with bundle-level
              pricing
            </li>
            <li>
              <strong>Product Catalogue</strong>:Enterprise catalogue with MRP,
              pricing tiers, and categories
            </li>
          </ul>

          {/* BUTTONS */}
          <div className="contact-management-four-buttons">
            <button className="contact-management-four-primary-btn">
              Contact Us
            </button>
            <button className="contact-management-four-secondary-btn">
              Learn More
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="contact-management-four-second-content">
          <div className="contact-management-four-img-container">
            <img
              src={Image1}
              alt="Configure Products"
              className="contact-management-four-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}