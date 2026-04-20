import React from "react";

import largeImg from "/assets/images/common/application-management-main-img.jpg";
import smallImg from "/assets/images/common/theEazy/footer-main-logo.svg";

export default function ApplicationManagement() {
  const defaultSectionContent = {
    titleHighlight: "TED",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="application-management">
      <div className="application-management-container">
        <div className="application-management-content">
          <div className="application-management-left">
            <img
              src={smallImg}
              alt="icon"
              className="application-management-icon"
            />
            <h2 className="application-management-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              created a complete application management system for their
              fellowship programme in Stacker
            </h2>

            <p className="application-management-desc">
              “Thanks to Stacker, the TED Fellows team each gets 8 hours – or
              roughly one working day – back per week”
            </p>
            <div className="application-management-card-main">
              <div className="application-management-highlight">
                <h3>55,000+</h3>
                <p>Managed tasks with ERP</p>
              </div>
              <div className="application-management-highlight">
                <h3>8hrs/week</h3>
                <p>Saved for each user</p>
              </div>
            </div>
          </div>
          <div className="application-management-right">
            <img
              src={largeImg}
              alt="Manager"
              className="application-management-main-img"
            />

            <div className="application-management-profile">
              <h4>Leonie Hoerster</h4>
              <span>Senior Program Manager, TED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
