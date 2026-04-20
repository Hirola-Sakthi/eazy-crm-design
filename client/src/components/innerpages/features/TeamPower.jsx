import React from "react";
import { CheckCircle, Users } from "lucide-react";
import TeamImage from "/assets/images/common/team-power-section-img.png";

export default function TeamPower() {
  const defaultSectionContent = {
    titleHighlight: "See Your",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="team-power-section">
      <div className="team-power-container">
        <div className="team-power-first-column">
          <div className="team-power-top-content">
            <h2 className="team-power-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              Entire Pipeline at a Glance
            </h2>
            <p className="team-power-desc">
              The Eazy CRM's Kanban deal board shows every open deal, organised
              by stage, value, and priority. Drag deals between stages as they
              progress. Colour-coded priority flags help reps focus on what
              matters most.
            </p>
          </div>

          <div className="team-power-bottom-content">
            <div className="team-power-feature">
              <CheckCircle className="team-power-icon" />
              <span>
                <strong>Visual Kanban Pipeline:</strong> Drag and drop deals
                across stages for faster pipeline control.
              </span>
            </div>

            <div className="team-power-feature">
              <CheckCircle className="team-power-icon" />
              <span>
                <strong>Multi-Pipeline Management:</strong> Run separate
                pipelines for products, teams, or regions.
              </span>
            </div>

            <div className="team-power-feature">
              <CheckCircle className="team-power-icon" />
              <span>
                <strong>Fully Custom Deal Stages:</strong> Define stage names,
                win probabilities, and ordering.
              </span>
            </div>

            <div className="team-power-feature">
              <CheckCircle className="team-power-icon" />
              <span>
                <strong>Deal Priority &amp; Classification:</strong> Organize
                deals by urgency and business type.
              </span>
            </div>

            <div className="team-power-feature">
              <CheckCircle className="team-power-icon" />
              <span>
                <strong>Flexible Deal Ownership:</strong> Assign, transfer, and
                manage deal responsibility with ease.
              </span>
            </div>

            <div className="team-power-feature">
              <CheckCircle className="team-power-icon" />
              <span>
                <strong>Account-Linked Deal Tracking:</strong> Connect deals to
                accounts for complete revenue visibility.
              </span>
            </div>
          </div>
          {/* <div className="team-power-button">
            <button className="primary-btn">
              Get Started <i className="icon icon-narrow unicon-arrow-right fw-bold" />
            </button>
          </div> */}
        </div>
        <div className="team-power-second-column">
          <div className="team-power-main-img">
            <img
              src={TeamImage}
              alt="Team Power"
              className="team-power-banner-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
