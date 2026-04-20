import React from "react";
import { Briefcase, BarChart3, Settings } from "lucide-react";

export default function BusinessOperations() {
  const defaultSectionContent = {
    titleHighlight: "Simplify",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="business-operations-section">
      <div className="business-operations-container">
        <div className="business-operations-left">
          <div className="business-operations-item">
            <div className="business-operations-icon-wrapper">
              <Briefcase className="business-operations-icon" />
            </div>
            <div className="business-operations-content">
              <h4>Rewards</h4>
              <p>
                The best credit cards offer some tantalizing combinations of
                promotions and prizes.
              </p>
            </div>
          </div>

          <div className="business-operations-item">
            <div className="business-operations-icon-wrapper">
              <BarChart3 className="business-operations-icon" />
            </div>
            <div className="business-operations-content">
              <h4>100% Secured</h4>
              <p>
                Cras dictum luctus tortor etiam ut auctor cubilia, massa non
                convallis a nostra tel.
              </p>
            </div>
          </div>

          <div className="business-operations-item">
            <div className="business-operations-icon-wrapper">
              <Settings className="business-operations-icon" />
            </div>
            <div className="business-operations-content">
              <h4>Balance Transfer</h4>
              <p>
                A balance transfer credit card can save you a lot of money in
                interest charges.
              </p>
            </div>
          </div>
        </div>
        <div className="business-operations-right">
          <div className="d-flex align-items-center justify-start pay-fast-minititle">
            <div className="cstack gap-1 py-1 px-2 border rounded-pill">
              <span className="d-inline-block w-4px h-4px rounded-circle bg-primary dark:bg-secondary" />
              <span className="fs-8 fw-bold text-uppercase text-black">
                Business Operations
              </span>
            </div>
          </div>
          <h2 className="business-operations-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
            intricate business operations with AI
          </h2>
          <p className="business-operations-desc">
            Easily envisage forthcoming results. Enthrall clientele and enhance
            their trust. Simplify intricate corporate measures with AI.
            Facilitate quicker, more educated choices.
          </p>
          <div className="business-operations-buttons">
            <button className="business-operations-btn-primary">
              Get Started{" "}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
