import React from "react";
import LeftImage from "/assets/images/common/human-agents-img-1.svg";
import RightImage from "/assets/images/common/human-agents-img-2.svg";
import CenterImage from "/assets/images/common/theEazy/footer-main-logo.svg";


export default function AccountManagementOne() {
  const defaultSectionContent = {
    titleHighlight: "Knowledge",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="account-management-one-section">
      <img
        src={RightImage}
        alt="Left Agent"
        className="account-management-one-image account-management-one-left-image"
      />

      <div className="account-management-one-content">
          <img
    src={CenterImage}
    alt="Center Icon"
    className="account-management-one-center-image"
  />
        <h2 className="account-management-one-title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
          and compliance for humans and agents
          <br />
        </h2>

        <p className="account-management-one-description">
          Keep employees and AI agents aligned with Basewell’s <br />
          learning platform and compliance SDK
        </p>
        <div className="account-management-one-buttons">
          <button className="account-management-one-btn-primary">
            Basewell is winding down
          </button>
          <button className="account-management-one-btn-outline">
            Get Started{" "}
            <i className="icon icon-narrow unicon-arrow-right fw-bold" />
          </button>
        </div>
      </div>
      <img
        src={LeftImage}
        alt="Right Agent"
        className="account-management-one-image account-management-one-right-image"
      />
    </section>
  );
}
