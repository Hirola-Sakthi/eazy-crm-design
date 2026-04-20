import React from "react";
import Image1 from "/assets/images/common/more-flexible-main-img.png";

export default function MoreFlexible() {
  const sectionContent = {
    titleHighlight: "Configure",
  };

  return (
    <section className="more-flexible-section">
      <div className="more-flexible-container">
        {/* LEFT CONTENT */}
        <div className="more-flexible-first-content">
          <div className="more-flexible-top-content">
            <h2 className="more-flexible-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              Products the Right Way — Every Time
            </h2>

            <p className="more-flexible-desc">
              Transform your team's potential into performance. Witness the real
              results that our tool brings to the table, amplifying collaboration
              and productivity.
            </p>
          </div>
          
          <ul className="more-flexible-list">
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
          <div className="more-flexible-buttons">
            <button className="more-flexible-primary-btn">
              Contact Us
            </button>
            <button className="more-flexible-secondary-btn">
              Learn More
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="more-flexible-second-content">
          <div className="more-flexible-img-container">
            <img
              src={Image1}
              alt="Configure Products"
              className="more-flexible-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}