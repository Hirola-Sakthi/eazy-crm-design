import React from "react";
import { BarChart3, Smartphone, FileText, ShieldCheck } from "lucide-react";

const LeadManagementSectionOne = () => {
      const defaultSectionContent = {
    titleHighlight: "Core",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="lead-management-section-one">
      <div className="lead-management-section-one__container">
            <h2 className="lead-management-section-one__title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
         features that set us <br/>apart from the competition
        </h2>

        <p className="lead-management-section-one__subtitle">
          Explore our standout features designed to deliver exceptional
          performance and value, distinguishing us from the competition.
        </p>

        <div className="lead-management-section-one__grid">
          <div className="lead-management-section-one__column">
            <div className="lead-management-section-one__card">
              <div className="lead-management-section-one__icon">
                <BarChart3 size={22} />
              </div>
              <h4>Real-time Analytics</h4>
              <p>
                Gain actionable insights with real-time analytics to monitor and
                improve lead performance.
              </p>
            </div>

            <div className="lead-management-section-one__card">
              <div className="lead-management-section-one__icon">
                <FileText size={22} />
              </div>
              <h4>Customizable Reports</h4>
              <p>
                Automate and customize reports to streamline sales and lead
                management workflows.
              </p>
            </div>
          </div>
          <div className="lead-management-section-one__image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
              alt="Lead management"
            />
          </div>
          <div className="lead-management-section-one__column">
            <div className="lead-management-section-one__card">
              <div className="lead-management-section-one__icon">
                <Smartphone size={22} />
              </div>
              <h4>Mobile Accessibility</h4>
              <p>
                Manage leads anytime, anywhere with our fully mobile-optimized
                platform.
              </p>
            </div>

            <div className="lead-management-section-one__card">
              <div className="lead-management-section-one__icon">
                <ShieldCheck size={22} />
              </div>
              <h4>Enhanced Security</h4>
              <p>
                Protect sensitive lead data with enterprise-grade security and
                compliance controls.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadManagementSectionOne;