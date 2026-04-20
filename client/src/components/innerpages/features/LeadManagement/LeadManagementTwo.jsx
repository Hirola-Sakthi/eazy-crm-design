import React from "react";
import {LockKeyholeOpen, RectangleEllipsis, Contact, SearchCheck, FingerprintPattern, FolderLock } from "lucide-react";


export default function LeadManagementTwo() {
          const defaultSectionContent = {
    titleHighlight: "Capture",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="lead-management-two-section">
      <div className="lead-management-two-container">

        <div className="lead-management-two-left">
          <div className="lead-management-two-bg-item lead-management-two-item-1">
            <span className="lead-management-two-bg-icon lead-management-two-bg-cirle-1 lead-management-two-icon-blue">
              <LockKeyholeOpen  />
            </span>
            <p>Web-to-Lead Forms </p>
          </div>

          <div className="lead-management-two-bg-item lead-management-two-item-2">
            <span className="lead-management-two-bg-icon bg-cirle-2 icon-green">
              <RectangleEllipsis  />
            </span>
            <p>Lead Capture Bot </p>
          </div>

          <div className="lead-management-two-bg-item lead-management-two-item-3">
            <span className="lead-management-two-bg-icon bg-cirle-3 icon-pink">
              <Contact  />
            </span>
            <p>LinkedIn Lead Sync </p>
          </div>
        </div>

        <div className="lead-management-two-center">
          <h2>
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
           Leads From Every Source
          </h2>

          <p>
            The Eazy CRM pulls leads from your website, LinkedIn, Facebook Lead Ads, WhatsApp, and manual entry — all into one pipeline. A configurable chatbot captures visitors who don't fill forms. Every lead arrives with source tracking so you always know what's working.
          </p>

          <button className="lead-management-two-btn">
            Learn More
            <i className="icon icon-narrow unicon-arrow-right fw-bold" />
          </button>
        </div>

        <div className="lead-management-two-right">
          <div className="lead-management-two-bg-item lead-management-two-item-4">
            <span className="lead-management-two-bg-icon lead-management-two-bg-cirle-4 lead-management-two-icon-orange">
              <SearchCheck  />
            </span>
            <p>Meta/Facebook Lead Ads</p>
          </div>

          <div className="lead-management-two-bg-item lead-management-two-item-5">
            <span className="lead-management-two-bg-icon lead-management-two-bg-cirle-5 lead-management-two-icon-yellow">
              <FingerprintPattern />
            </span>
            <p>Bulk CSV Import </p>
          </div>

          <div className="lead-management-two-bg-item lead-management-two-item-6">
            <span className="lead-management-two-bg-icon lead-management-two-bg-cirle-6 lead-management-two-icon-sky">
              <FolderLock  />
            </span>
            <p>30+ Lead Fields </p>
          </div>
        </div>

      </div>
    </section>
  );
}
