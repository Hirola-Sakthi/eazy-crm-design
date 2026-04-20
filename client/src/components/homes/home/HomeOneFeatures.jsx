import { Link } from "react-router-dom";
import { useState } from "react";

export default function HomeOneFeatures() {
  const [activeTab, setActiveTab] = useState(1);

  const PointCard = ({ points }) => (
    <div
      className="points-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "10px",
        marginTop: "12px",
      }}
    >
      {points.map((point, idx) => (
        <div
          key={idx}
          className="point-card-item"
          style={{
            padding: "10px 12px",
            borderRadius: "8px",
            // background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
            // border: "1px solid #e2e8f0",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            transition: "all 0.25s ease",
            cursor: "default",
          }}
        >
          <span
            style={{
              fontSize: "10px",
              fontWeight: "700",
              color: "#fff",
              background: "linear-gradient(135deg, #2a2a72, #1338be)",
              padding: "4px 8px",
              borderRadius: "6px",
              flexShrink: 0,
              minWidth: "28px",
              textAlign: "center",
            }}
          >
            {String(idx + 1).padStart(2, "0")}
          </span>
          <span
            style={{
              fontSize: "13px",
              fontWeight: "500",
              color: "#334155",
              lineHeight: "1.4",
            }}
          >
            {point}
          </span>
        </div>
      ))}
      <style jsx>{`
        .point-card-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          border-color: #6366f1 !important;
          background: linear-gradient(135deg, #fff 0%, #f8fafc 100%) !important;
        }

        :global(.dark) .point-card-item {
          background: linear-gradient(
            135deg,
            #1e293b 0%,
            #0f172a 100%
          ) !important;
          border-color: #334155 !important;
        }

        :global(.dark) .point-card-item span:last-child {
          color: #e2e8f0 !important;
        }

        @media (max-width: 640px) {
          .points-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );

  const peopleManagementPoints = [
    "Recruitment & Applicant Tracking",
    "Employee Records & Self-Service Portal",
    "Attendance, Leaves & Shift Management",
    "100% Compliant Indian Payroll (EPF/ESI/TDS)",
    "Performance Management & Reviews",
    "Learning & Development (LMS)",
  ];

  const salesCRMPoints = [
    "Lead Capture & AI-Powered Scoring",
    "Visual Pipeline & Deal Management",
    "WhatsApp, Email & SMS Campaigns",
    "Quotations & Professional Invoicing",
    "Customer Success & Retention Tools",
    "Sales Analytics & Forecasting",
  ];

  const financePoints = [
    "Accounting & Chart of Accounts",
    "Bank Reconciliation & GST Compliance",
    "Expense Management & Approvals",
    "Inventory & Warehouse Management",
    "Purchase Orders & Vendor Management",
    "Asset Tracking & Depreciation",
  ];

  const projectsPoints = [
    "Project Planning & Milestone Tracking",
    "Tasks, Sprints & Kanban Boards",
    "Time Tracking & Timesheets",
    "Team Productivity Monitoring",
    "Client & Vendor Management",
    "Resource Allocation & Utilization",
  ];

  const aiAnalyticsPoints = [
    "Predictive Analytics & Forecasting",
    "AI-Powered Smart Recommendations",
    "Automated Insights & Anomaly Detection",
    "Natural Language Query Search",
    "Sales Intelligence & Lead Scoring",
    "Workforce Intelligence & Retention Analysis",
  ];

  return (
    <div
      id="main_features"
      className="main-features section panel overflow-hidden"
    >
      <div className="section-outer panel pb-6 xl:pb-6">
        <div className="container max-w-xl">
          <div
            className="section-inner panel"
            data-anime="onview: -100; targets: >*; translateY: [48, 0]; opacity: [0, 1]; easing: spring(1, 80, 10, 0); duration: 450; delay: anime.stagger(100, {start: 100});"
          >
            <div className="panel vstack items-center gap-2 xl:gap-3 mb-4 sm:mb-8 xl:mb-9 sm:max-w-600px xl:max-w-700px mx-auto text-center">
              <div className="cstack gap-1 py-1 px-2 border rounded-pill">
                <span className="d-inline-block w-4px h-4px rounded-circle bg-primary-400" />
                <span className="fs-8 fw-bold text-uppercase text-black">
                  Smart
                </span>
              </div>
              <h2 className="h3 lg:h2 xl:h1 m-0 px-2">
                {" "}
                <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5 mt-2">
                  Too Many Tools,
                </span>{" "}
                <br />
                Too Much Chaos
              </h2>
              <p className="fs-6 xl:fs-5 text-dark dark:text-white text-opacity-70">
                Your sales team uses one CRM, finance runs on Tally, inventory sits in spreadsheets, and support happens on WhatsApp — but none of them are connected, slowing everything down. Deals close but invoices are manual, stock runs low but finance reacts late, and customers leave while warning signs stay hidden across tools. The Eazy CRM brings everything into one place — one platform, one source of truth, zero silos.
              </p>
              <button className="primary-btn">
                Explore Features{" "}
                <i className="icon icon-narrow unicon-arrow-right fw-bold" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
