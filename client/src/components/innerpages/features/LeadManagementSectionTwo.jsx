import React from "react";

const LeadManagementSectionTwo = () => {
  const defaultSectionContent = {
    titleHighlight: "We provide",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="lead-management-section-two">
      <div className="lead-management-section-two__container">
        <div className="lead-management-section-two__content">
          <h2 className="lead-management-section-two__title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
             the best <br /> process experience
          </h2>
          <p className="lead-management-section-two__desc">
            Automate and customize reports to streamline sales and lead
            management workflows.
          </p>
          <div className="lead-management-section-two__steps">
            <div className="lead-management-section-two__step">
              <div className="lead-management-section-two__step-index">01</div>
              <div className="lead-management-section-two__step-content">
                <h4>Briefing</h4>
                <p>
                  First thing you determine the concept and model you want, then
                  choose what colors and materials you want to use in your
                  furniture.
                </p>
              </div>
            </div>

            <div className="lead-management-section-two__step">
              <div className="lead-management-section-two__step-index">02</div>
              <div className="lead-management-section-two__step-content">
                <h4>Processing</h4>
                <p>
                  When the briefing process is complete and what the client
                  wants has been achieved. Then we carry out the execution of
                  the desired concept.
                </p>
              </div>
            </div>

            <div className="lead-management-section-two__step">
              <div className="lead-management-section-two__step-index">03</div>
              <div className="lead-management-section-two__step-content">
                <h4>Finishing</h4>
                <p>
                  After the process is complete, we will immediately carry out
                  the finishing stage and do it carefully to ensure there are no
                  mistakes.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="lead-management-section-two__image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
            alt="Process Experience"
            className="lead-management-section-two__image"
          />
        </div>
      </div>
    </section>
  );
};

export default LeadManagementSectionTwo;
