 import React from "react";
import { RefreshCw, Radio, Users, Eye, Zap } from "lucide-react";

const benefits = [
  {
    number: "01",
    icon: <RefreshCw />,
    label: "Real-time data synchronization",
    sub: "Every system stays in sync automatically — no manual updates, no stale records across your stack.",
  },
  {
    number: "02",
    icon: <Radio />,
    label: "Reduced manual work & errors",
    sub: "Eliminate repetitive data entry and cut down on operational errors across every department.",
  },
  {
    number: "03",
    icon: <Users />,
    label: "Improved team collaboration",
    sub: "Break down silos and give every department a shared, unified source of truth.",
  },
  {
    number: "04",
    icon: <Eye />,
    label: "Complete business visibility",
    sub: "Get a 360° view across all your tools, processes, and customer touchpoints in one place.",
  },
  {
    number: "05",
    icon: <Zap />,
    label: "Faster, data-driven decisions",
    sub: "Act on accurate, up-to-date insights instead of chasing down fragmented data.",
  },
];

export default function WhyIntegrationsMatter() {
  return (
    <section className="wim-section">
      <div className="wim-container">

        {/* ── Header ── */}
        <div className="wim-header">
          <p className="wim-eyebrow">Platform philosophy</p>
          <h2 className="wim-headline">
            Why{" "}
            <span className="wim-headline-accent">integrations</span> matter
          </h2>
          <p className="wim-lead">
            Disconnected tools create silos, slow down teams, and lead to
            inconsistent data. Eazy CRM eliminates these challenges by ensuring
            every system works together seamlessly.
          </p>
        </div>

        <div className="wim-divider" />

        {/* ── Benefits List ── */}
        <div className="wim-list">
          {benefits.map((item, index) => (
            <div className="wim-row" key={index}>
              <div className="wim-num">{item.number}</div>
              <div className="wim-icon-wrap">
                <div className="wim-icon">{item.icon}</div>
              </div>
              <div className="wim-body">
                <p className="wim-item-label">{item.label}</p>
                <p className="wim-item-sub">{item.sub}</p>
              </div>
              <div className="wim-arrow">→</div>
            </div>
          ))}
        </div>

        {/* ── Bottom Banner ── */}
        <div className="wim-banner">
          <div className="wim-banner-dot" />
          <p className="wim-banner-text">
            Eazy CRM connects every tool in your stack — so your team spends
            less time switching between apps and more time closing deals.
          </p>
        </div>

      </div>
    </section>
  );
}