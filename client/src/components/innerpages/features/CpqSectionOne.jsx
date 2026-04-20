import React from "react";

const CpqSectionOne = () => {
  const defaultSectionContent = {
    titleHighlight: "Your",
  };

  const sectionContent = defaultSectionContent;

  return (
    <section className="cpq-section-one-parallax">
      <div className="cpq-section-one-bg">
        <div className="cpq-section-one-overlay"></div>

        <div className="cpq-section-one-wrapper">
          <div className="cpq-section-one-glass-card">
                   <div className="d-flex align-items-center justify-center">
              <div className="cstack gap-1 py-1 px-2 border rounded-pill">
                <span className="d-inline-block w-4px h-4px rounded-circle bg-primary dark:bg-secondary" />
                <span className="fs-8 fw-bold text-uppercase text-black">
                  ENTERPRISE CPQ PLATFORM
                </span>
              </div>
            </div>

            <h2 className="cpq-section-one-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              always-on
              <br />
              privacy partner
            </h2>

            <p className="cpq-section-one-subtitle">
              Eliminate manual pricing, reduce errors, and accelerate revenue
              <br />
              with a powerful CPQ engine built for modern sales teams.
            </p>

            <div className="cpq-section-one-feature-row">
              <div className="cpq-section-one-feature-card">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png"
                  alt="Configurator"
                />
                <h4>Smart Configurator</h4>
                <span>Rule-based product setup</span>
              </div>

              <div className="cpq-section-one-feature-card">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/4149/4149678.png"
                  alt="Pricing"
                />
                <h4>Dynamic Pricing</h4>
                <span>Real-time price engine</span>
              </div>

              <div className="cpq-section-one-feature-card">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/942/942799.png"
                  alt="Quotes"
                />
                <h4>Instant Quotes</h4>
                <span>Generate PDFs instantly</span>
              </div>
            </div>

            <div className="cpq-section-one-actions">
              <button className="cpq-section-one-btn-primary">
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CpqSectionOne;