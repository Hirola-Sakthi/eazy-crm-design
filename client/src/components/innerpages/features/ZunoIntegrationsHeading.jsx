import React from "react";

export default function ZunoIntegrationsHeading() {
  const defaultSectionContent = {
    titleHighlight: "All Your Tools. One Connected CRM.",
  };
  const sectionContent = defaultSectionContent;

  return (
    <>
      <div className="zuno-integration-banner-content-container">
        <h2 className="zuno-integration-banner-title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            Meet {sectionContent.titleHighlight}
          </span>{" "}
          <br />
        </h2>

        <p className="zuno-integration-banner-desc">
          Stop switching between apps and start working from a single source of
          truth. The Eazy CRM integrates deeply with your existing tech stack,
          ensuring every action — whether it’s a lead capture, meeting,
          purchase, or payment — is instantly reflected across your system. This
          unified approach improves team collaboration, speeds up workflows, and
          gives leadership a complete, real-time view of business performance.
        </p>

        {/* <div className="zuno-integration-banner-button-wrap">
              <button className="zuno-integration-banner-btn-primary">
                Signup for free{" "}
                <i className="icon icon-narrow unicon-arrow-right fw-bold" />
              </button>
              <button className="zuno-integration-banner-btn-secondary">
                Request demo
              </button>
            </div> */}
      </div>
    </>
  );
}
