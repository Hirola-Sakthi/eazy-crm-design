import React from "react";
import Image1 from "/assets/images/common/finance-management-image-2.png";
import { Funnel, MonitorCloud, Notebook, Sparkles } from "lucide-react";


export default function Capabilities() {
      const defaultSectionContent = {
    titleHighlight: "From Quote to Payment.",
  };
  const sectionContent = defaultSectionContent;

  return (
    <section className="capabilities-section">
      <div className="capablilities-container">
        <div className="capabilities-first-column">
          <img
            src={Image1}
            alt="Capabilities"
            className="capabilities-image"
          />
        </div>
        <div className="capabilities-second-column">
          <div className="capabilities-second-colunm-content">
            <h2 className="capabilities-title">
                <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                  {sectionContent.titleHighlight}
                </span>{" "}<br/>
                   Without Leaving <br /> The Eazy CRM  
              

              </h2>


            <p className="capabilities-description">
          The Eazy CRM is built with Indian compliance at its core — generate GST invoices, automate TDS/TCS, file e-invoices, and manage HSN/SAC codes effortlessly, all while staying fully compliant and secure with built-in DPDP support.
            </p>
          </div>

          <div className="capabilities-main-cards">

            <div className="capabilities-card">
              <div className="capabilities-card-icon"><MonitorCloud /></div>
              <div className="capabilities-card-content">
                <h4>GST Ready</h4>
                <p>Create fully compliant invoices and e-invoices instantly.</p>
              </div>
            </div>

            <div className="capabilities-card">
              <div className="capabilities-card-icon"><Funnel /></div>
              <div className="capabilities-card-content">
                <h4>Tax Automation</h4>
                <p>Automatic TDS/TCS calculations with zero manual work.</p>
              </div>
            </div>

            <div className="capabilities-card">
              <div className="capabilities-card-icon"><Notebook /></div>
              <div className="capabilities-card-content">
                <h4>Smart Coding</h4>
                <p>HSN/SAC codes managed and applied seamlessly.</p>
              </div>
            </div>

            <div className="capabilities-card">
              <div className="capabilities-card-icon"><Sparkles /></div>
              <div className="capabilities-card-content">
                <h4>Data Protection</h4>
                <p>Built-in DPDP compliance to keep your data secure.</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
