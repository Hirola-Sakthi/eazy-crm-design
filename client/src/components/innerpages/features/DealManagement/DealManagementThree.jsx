import React from "react";
import CardImage1 from "/assets/images/common/essential-tool-card-image-1.avif";
import CardImage2 from "/assets/images/common/essential-tool-card-image-2.png";
import { BellRing, Clock, FolderOpen } from "lucide-react";

export default function DealManagementThree() {
  const defaultSectionContent = {
    titleHighlight: "Forecast",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="deal-management-three-section">
      <div className="deal-management-three-wrapper">
        <h2 className="deal-management-three-title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
          Revenue<br/> With Confidence
        </h2>
        <p className="deal-management-three-description">
          The Eazy CRM calculates your weighted pipeline forecast using deal values and stage probabilities — automatically. Sales managers get a real-time view of expected monthly and quarterly revenue without building a single spreadsheet.
        </p>
        <div className="deal-management-three-image-row">
          <div className="deal-management-three-image-card">
            <img src={CardImage1} alt="Built-in Communication" />
            <h3>Revenue Forecasting</h3>
            <p>
              Forecast future revenue using weighted probabilities assigned to each pipeline stage.
            </p>
          </div>

          <div className="deal-management-three-image-card">
            <img src={CardImage2} alt="Scalable Teams" />
            <h3>Expected Close Date Tracking</h3>
            <p>
              Monitor expected close dates and compare them with actual deal completion dates.
            </p>
          </div>
        </div>

        <div className="deal-management-three-feature-row">
          <div className="deal-management-three-feature-item">
            <span className="deal-management-three-icon">
              <Clock />
            </span>

            <h4>Deal Splitting</h4>
            <p>Split deal value and revenue credit across multiple sales reps involved in the deal.</p>
          </div>

          <div className="deal-management-three-feature-item">
            <span className="deal-management-three-icon">
              {" "}
              <BellRing />
            </span>
            <h4>Pipeline Configuration</h4>
            <p>Customize pipeline stages, probabilities, and workflows based on specific business needs.</p>
          </div>

          <div className="deal-management-three-feature-item">
            <span className="deal-management-three-icon">
              <FolderOpen />
            </span>
            <h4>Import / Export</h4>
            <p>Import and export deals in bulk using CSV files for reporting or data migration.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
