import React from "react";
import { Cpu, Layers, Package, Settings, Zap } from "lucide-react";


export default function LeadManagementFour(){

    const defaultSectionContent = {
    titleHighlight: "Convert,",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="lead-management-four-section">
      <div className="lead-management-four-container">
        <div className="lead-management-four-content">
          <h2 className="lead-management-four-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
            Leads to Deals Contacts & Accounts in One Click
          </h2>
          <p className="lead-management-four-subtitle">
           When a lead is ready, The Eazy CRM converts it to a deal, contact, and account simultaneously — with full field mapping. No copy-pasting. No data loss. Your pipeline is updated instantly.
          </p>
        </div>

        <div className="lead-management-four-card-container">

          <div className="lead-management-four-card lead-management-four-span-2">
            <h3 className="lead-management-four-card-title">
              <span className="lead-management-four-icon">
                <Package size={20} />
              </span>
              One-Click Conversion 
            </h3>
            <p className="lead-management-four-card-desc">
          Instantly convert leads into deals, contacts, and accounts with automatic field mapping. Eliminate manual entry and ensure data flows seamlessly across your sales pipeline.
            </p>
          </div>

          <div className="lead-management-four-card lead-management-four-span-2">
            <h3 className="lead-management-four-card-title">
              <span className="lead-management-four-icon">
                <Settings size={20} />
              </span>
              Lead Request Workflow 
            </h3>
            <p className="lead-management-four-card-desc">
              Create structured approval processes for lead assignments and ownership changes. Ensure every lead is routed to the right person with full visibility and control.
            </p>
          </div>

          <div className="lead-management-four-card lead-management-four-span-2">
            <h3 className="lead-management-four-card-title">
              <span className="lead-management-four-icon">
                <Zap size={20} />
              </span>
             Lead Tasks & Appointments 
            </h3>
            <p className="lead-management-four-card-desc">
             Schedule follow-ups, meetings, and reminders directly within the CRM. Stay organized with calendar sync and never miss an important interaction.
            </p>
          </div>

          <div className="lead-management-four-card lead-management-four-span-3">
            <h3 className="lead-management-four-card-title">
              <span className="lead-management-four-icon">
                <Cpu size={20} />
              </span>
             Lead Attachments & Notes 
            </h3>
            <p className="lead-management-four-card-desc">
             Attach files and add rich, timestamped notes to every lead record. Keep all conversations, documents, and context in one centralized place.
            </p>
          </div>

          <div className="lead-management-four-card lead-management-four-span-3">
            <h3 className="lead-management-four-card-title">
              <span className="lead-management-four-icon">
                <Layers size={20} />
              </span>
              Bulk Export 
            </h3>
            <p className="lead-management-four-card-desc">
              Export your lead data anytime in CSV format for reporting or analysis. Access and share critical information easily across teams and tools.
            </p>
          </div>


        </div>
      </div>
    </section>
  );
}
