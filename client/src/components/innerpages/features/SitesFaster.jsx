import React from "react";
import { Cpu, Layers, Package, Settings, Zap } from "lucide-react";


export default function SiteFaster(){

    const defaultSectionContent = {
    titleHighlight: "Convert,",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="site-faster-section">
      <div className="site-faster-container">
        <div className="site-faster-content">
          <h2 className="site-faster-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
            Leads to Deals Contacts & Accounts in One Click
          </h2>
          <p className="site-faster-subtitle">
           When a lead is ready, The Eazy CRM converts it to a deal, contact, and account simultaneously — with full field mapping. No copy-pasting. No data loss. Your pipeline is updated instantly.
          </p>
        </div>

        <div className="site-faster-card-container">

          <div className="site-faster-card site-faster-span-2">
            <h3 className="site-faster-card-title">
              <span className="site-faster-icon">
                <Package size={20} />
              </span>
              One-Click Conversion 
            </h3>
            <p className="site-faster-card-desc">
          Instantly convert leads into deals, contacts, and accounts with automatic field mapping. Eliminate manual entry and ensure data flows seamlessly across your sales pipeline.
            </p>
          </div>

          <div className="site-faster-card site-faster-span-2">
            <h3 className="site-faster-card-title">
              <span className="site-faster-icon">
                <Settings size={20} />
              </span>
              Lead Request Workflow 
            </h3>
            <p className="site-faster-card-desc">
              Create structured approval processes for lead assignments and ownership changes. Ensure every lead is routed to the right person with full visibility and control.
            </p>
          </div>

          <div className="site-faster-card site-faster-span-2">
            <h3 className="site-faster-card-title">
              <span className="site-faster-icon">
                <Zap size={20} />
              </span>
             Lead Tasks & Appointments 
            </h3>
            <p className="site-faster-card-desc">
             Schedule follow-ups, meetings, and reminders directly within the CRM. Stay organized with calendar sync and never miss an important interaction.
            </p>
          </div>

          <div className="site-faster-card site-faster-span-3">
            <h3 className="site-faster-card-title">
              <span className="site-faster-icon">
                <Cpu size={20} />
              </span>
             Lead Attachments & Notes 
            </h3>
            <p className="site-faster-card-desc">
             Attach files and add rich, timestamped notes to every lead record. Keep all conversations, documents, and context in one centralized place.
            </p>
          </div>

          <div className="site-faster-card site-faster-span-3">
            <h3 className="site-faster-card-title">
              <span className="site-faster-icon">
                <Layers size={20} />
              </span>
              Bulk Export 
            </h3>
            <p className="site-faster-card-desc">
              Export your lead data anytime in CSV format for reporting or analysis. Access and share critical information easily across teams and tools.
            </p>
          </div>


        </div>
      </div>
    </section>
  );
}
