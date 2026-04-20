 import React from "react";
import { CheckCircle } from "lucide-react";
import TeamImage from "/assets/images/common/team-power-section-img.png";

export default function ContractManagementSection1() {
  return (
    <section className="cms1-section">
      <div className="cms1-container">
        <div className="cms1-first-column">
          <div className="cms1-top-content">
            <h2 className="cms1-title">
              Build a 360° Contact View{" "}
              <span
                className="cms1-title-brand"
                style={{
                  background: "linear-gradient(135deg, #2a2a72, #1338be)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Across Your Business
              </span>
            </h2> 
            <p className="cms1-desc">
              Every contact in The Eazy CRM comes with a complete profile —
              including personal details, company association, communication
              history, and activity timeline. This ensures your team can
              understand customer relationships instantly, personalize every
              interaction, and collaborate without confusion.
            </p>
          </div>

          <div className="cms1-bottom-content">
            <div className="cms1-feature">
              <CheckCircle className="cms1-icon" />
              <span>
                <strong>Understand customer relationships instantly</strong> with
                a full history of interactions and touchpoints in one place.
              </span>
            </div>

            <div className="cms1-feature">
              <CheckCircle className="cms1-icon" />
              <span>
                <strong>Personalize every interaction</strong> using complete
                contact profiles with company associations and communication
                history.
              </span>
            </div>

            <div className="cms1-feature">
              <CheckCircle className="cms1-icon" />
              <span>
                <strong>Collaborate without confusion</strong> — shared activity
                timelines keep every team member aligned on each contact.
              </span>
            </div>
          </div>
        </div>

        <div className="cms1-second-column">
          <div className="cms1-main-img">
            <img
              src={TeamImage}
              alt="360 Contact View"
              className="cms1-banner-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}