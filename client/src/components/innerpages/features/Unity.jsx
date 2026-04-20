import React from "react";
import { Check } from "lucide-react";

import Image1 from "/assets/images/common/unity-section-main-img-1.webp";
import Image2 from "/assets/images/common/unity-section-main-img-2.webp";
import Image3 from "/assets/images/common/unity-section-main-img-3.webp";

export default function Unity() {
  const defaultSectionContent = {
    titleHighlight: "Freedom",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="unity-section">
      <div className="unity-container">
        <div className="unity-header">
          <h2 className="unity-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
            Through Unity
          </h2>
          <p className="unity-desc">
            Bindplane unifies three elements of a complete telemetry pipeline —
            advancing OpenTelemetry’s core mission of portable telemetry and
            effective observability.
          </p>
        </div>

        <div className="unity-timeline">
          <div className="unity-row">
            <div className="unity-card left">
              <h4>Unified Telemetry</h4>
              <ul className="unity-list">
                <li>
                  <span className="unity-icon-wrap">
                    <Check size={14} />
                  </span>
                  Single collector
                </li>
                <li>
                  <span className="unity-icon-wrap">
                    <Check size={14} />
                  </span>
                  Standardized telemetry
                </li>
                <li>
                  <span className="unity-icon-wrap">
                    <Check size={14} />
                  </span>
                  Metrics, logs, traces & profiles
                </li>
              </ul>
            </div>

            <div className="unity-timeline-center">
              <span className="unity-timeline-number">1</span>
            </div>

            <div className="unity-image">
              <img src={Image1} alt="Unified Telemetry" />
            </div>
          </div>

          <div className="unity-row">
            <div className="unity-image-2">
              <img src={Image2} alt="Unified Fleet" />
            </div>

            <div className="unity-timeline-center">
              <span className="unity-timeline-number">2</span>
            </div>

            <div className="unity-card right">
              <h4>Unified Fleet</h4>
              <ul className="unity-list">
                <li>
                  <span className="unity-icon-wrap">
                    <Check size={14} />
                  </span>
                  Manage up to 1,000,000 collectors
                </li>
                <li>
                  <span className="unity-icon-wrap">
                    <Check size={14} />
                  </span>
                  Installation & upgrades
                </li>
                <li>
                  <span className="unity-icon-wrap">
                    <Check size={14} />
                  </span>
                  Configuration rollouts
                </li>
              </ul>
            </div>
          </div>
          <div className="unity-row">
            <div className="unity-card left">
              <h4>Unified Control</h4>
              <ul className="unity-list">
                <li>
                  <span className="unity-icon-wrap">
                    <Check size={14} />
                  </span>
                  Configuration builder
                </li>
                <li>
                  <span className="unity-icon-wrap">
                    <Check size={14} />
                  </span>
                  Intelligent processors
                </li>
                <li>
                  <span className="unity-icon-wrap">
                    <Check size={14} />
                  </span>
                  Transformation preview
                </li>
              </ul>
            </div>

            <div className="unity-timeline-center">
              <span className="unity-timeline-number">3</span>
            </div>

            <div className="unity-image">
              <img src={Image3} alt="Unified Control" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
