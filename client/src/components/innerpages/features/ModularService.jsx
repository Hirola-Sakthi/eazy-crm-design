import React from "react";
import { ArrowRight, Cpu, Layers, Package, Settings, Zap } from "lucide-react";

export default function ModularService() {
  const defaultSectionContent = {
    titleHighlight: "Track",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="modular-service-section">
      <div className="modular-service-container">
        <div className="modular-service-content">
          <h2 className="simplify-security-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
            Every Deal <br/>Activity in a Timeline
          </h2>
          <p className="modular-service-subtitle">
           Every call, email, meeting, note, and task is automatically logged on the deal timeline. Reps have full context before every conversation. Managers can review deal history without asking for updates.
          </p>
        </div>

        <div className="modular-service-card-container">
          <div className="modular-service-card modular-service-span-3">
            <h3 className="modular-service-card-title">
              <span className="modular-service-icon">
                <Cpu size={20} />
              </span>
             Deal Activities Timeline
            </h3>
            <p className="modular-service-card-desc">
              View a complete chronological timeline of calls, emails, meetings, and notes associated with each deal for full context.
            </p>
            <a className="modular-service-card-link">
              Learn more <ArrowRight size={16} />
            </a>
          </div>

          <div className="modular-service-card modular-service-span-3">
            <h3 className="modular-service-card-title">
              <span className="modular-service-icon">
                <Layers size={20} />
              </span>
              Deal Request Workflow
            </h3>
            <p className="modular-service-card-desc">
              Enable approval workflows for high-value or special deals, ensuring compliance before final commitment.
            </p>
            <a className="modular-service-card-link">
              Learn more <ArrowRight size={16} />
            </a>
          </div>

          <div className="modular-service-card modular-service-span-2">
            <h3 className="modular-service-card-title">
              <span className="modular-service-icon">
                <Package size={20} />
              </span>
              Deal Comments
            </h3>
            <p className="modular-service-card-desc">
              Collaborate internally with team members using comments and @mentions to discuss deal progress and next steps
            </p>
          </div>

          <div className="modular-service-card modular-service-span-2">
            <h3 className="modular-service-card-title">
              <span className="modular-service-icon">
                <Settings size={20} />
              </span>
              Deal Attachments
            </h3>
            <p className="modular-service-card-desc">
             Upload and manage proposals, contracts, quotations, and other supporting documents directly within the deal.
            </p>
          </div>

          <div className="modular-service-card modular-service-span-2">
            <h3 className="modular-service-card-title">
              <span className="modular-service-icon">
                <Zap size={20} />
              </span>
              Deal History & Audit Log
            </h3>
            <p className="modular-service-card-desc">
              Track all changes made to a deal, including stage updates and value edits, for transparency and accountability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
