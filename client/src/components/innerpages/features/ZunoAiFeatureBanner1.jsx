import React from "react";

const ZunoAiFeatureBanner1 = () => {
  return (
    <>
    <section className="zuno-integration-banner-section">
        <div className="zuno-integration-banner-content"> 
      <div className="zuno-integration-banner-content-container">
        <h2 className="zuno-integration-banner-title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            Meet {sectionContent.titleHighlight}
          </span>{" "}
          Your <br /> Intelligent Business Co-Pilot
        </h2>

        <p className="zuno-integration-banner-desc">
          Most CRMs store data. Zuno AI turns that data into decisions. The Eazy
          CRM's native intelligence engine runs 15+ specialised AI agents across
          every module — scoring leads, analysing deals, drafting emails,
          predicting churn, and forecasting demand — so your team spends time
          acting, not analysing.{" "}
        </p>
        <div className="zuno-integration-banner-button-wrap">
          <button className="zuno-integration-banner-btn-primary">
            Signup for free{" "}
            <i className="icon icon-narrow unicon-arrow-right fw-bold" />
          </button>
          <button className="zuno-integration-banner-btn-secondary">
            Request demo
          </button>
        </div>
      </div>
      </div>
      </section>
    </>
  );
};

export default ZunoAiFeatureBanner1;
