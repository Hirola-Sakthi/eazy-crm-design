import React from "react";
import { Cpu, Layers, Package, Settings, Zap } from "lucide-react";


export default function CpqApproveQuotes(){

    const defaultSectionContent = {
    titleHighlight: "Generate & Approve ",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="cpq-approved-quotes-section">
      <div className="cpq-approved-quotes-container">
        <div className="cpq-approved-quotes-content">
          <h2 className="cpq-approved-quotes-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
             <br/>Quotes in Minutes
          </h2>
          <p className="cpq-approved-quotes-subtitle">
           Create accurate quotes fast with automated pricing, configurable approvals, and branded templates—so deals move forward without delays.
          </p>
        </div>

        <div className="cpq-approved-quotes-card-container">

          <div className="cpq-approved-quotes-card cpq-approved-quotes-span-2">
            <h3 className="cpq-approved-quotes-card-title">
              <span className="cpq-approved-quotes-icon">
                <Package size={20} />
              </span>
             Quote Generation 
            </h3>
            <p className="cpq-approved-quotes-card-desc">
          Quickly create detailed quotes with configured products, automated pricing, discounts, taxes, and commercial terms.
            </p>
          </div>

          <div className="cpq-approved-quotes-card cpq-approved-quotes-span-2">
            <h3 className="cpq-approved-quotes-card-title">
              <span className="cpq-approved-quotes-icon">
                <Settings size={20} />
              </span>
              Quote Templates
            </h3>
            <p className="cpq-approved-quotes-card-desc">
             Design fully branded, customisable PDF quote templates for a consistent customer experience.
            </p>
          </div>

          <div className="cpq-approved-quotes-card cpq-approved-quotes-span-2">
            <h3 className="cpq-approved-quotes-card-title">
              <span className="cpq-approved-quotes-icon">
                <Zap size={20} />
              </span>
             Quote Workflow
            </h3>
            <p className="cpq-approved-quotes-card-desc">
             Route quotes through structured, multi-step approvals for pricing exceptions and high-value opportunities.
            </p>
          </div>

          <div className="cpq-approved-quotes-card cpq-approved-quotes-span-3">
            <h3 className="cpq-approved-quotes-card-title">
              <span className="cpq-approved-quotes-icon">
                <Cpu size={20} />
              </span>
             Approval Workflows 
            </h3>
            <p className="cpq-approved-quotes-card-desc">
             Configure approval chains based on deal size, margin thresholds, or product type.
            </p>
          </div>

          <div className="cpq-approved-quotes-card cpq-approved-quotes-span-3">
            <h3 className="cpq-approved-quotes-card-title">
              <span className="cpq-approved-quotes-icon">
                <Layers size={20} />
              </span>
              CPQ Settings
            </h3>
            <p className="cpq-approved-quotes-card-desc">
             Centrally manage CPQ rules and configurations to ensure pricing accuracy and business control.
            </p>
          </div>


        </div>
      </div>
    </section>
  );
}
