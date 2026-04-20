 import React from "react";

// ─── JSON DATA ────────────────────────────────────────────────────────────────
const inventoryAgents = [
  {
    id: 1,
    titleHighlight: "Multi-Warehouse Management",
    heading: "Complete Visibility Across Every Location",
    description:
      "Manage inventory across multiple warehouses, godowns, or locations with complete visibility. Track stock levels per location in real time and transfer inventory seamlessly between warehouses. This ensures accurate stock distribution, reduces fulfilment delays, and helps businesses scale operations efficiently while maintaining centralized control over all inventory.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Multi-Warehouse Management Illustration",
    reverse: false,
  },
  {
    id: 2,
    titleHighlight: "Real-Time Stock Tracking",
    heading: "Always Know What's in Stock",
    description:
      "Monitor stock levels dynamically with real-time updates for opening stock, purchases, sales, and current inventory value. Every transaction instantly reflects in the system, giving your team accurate, up-to-date data. This eliminates guesswork, prevents stock discrepancies, and ensures better decision-making across sales, procurement, and operations.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Real-Time Stock Tracking Illustration",
    reverse: true,
  },
  {
    id: 3,
    titleHighlight: "Stock Adjustments",
    heading: "Keep Inventory Accurate, Always",
    description:
      "Easily increase or decrease stock levels with proper documentation, including reasons, notes, and batch selection. Whether correcting discrepancies, handling damages, or updating physical counts, stock adjustments ensure inventory accuracy. This feature maintains accountability and provides clear records for audits and operational transparency.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Stock Adjustments Illustration",
    reverse: false,
  },
  {
    id: 4,
    titleHighlight: "Stock History",
    heading: "Full Audit Trail, Zero Blind Spots",
    description:
      "Maintain a complete audit trail of every stock movement, including purchases, sales, transfers, and adjustments. View before-and-after quantities along with timestamps and user actions. This detailed history ensures traceability, supports compliance, and helps identify issues quickly, improving overall inventory control and accountability.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Stock History Illustration",
    reverse: true,
  },
  {
    id: 5,
    titleHighlight: "Stock Valuation",
    heading: "Know Your Inventory's True Worth",
    description:
      "Automatically calculate inventory value using weighted average cost across all products and transactions. This ensures accurate financial reporting and better margin analysis. With real-time valuation, businesses can monitor inventory worth, optimize pricing strategies, and maintain alignment between inventory and accounting systems.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Stock Valuation Illustration",
    reverse: false,
  },
  {
    id: 6,
    titleHighlight: "Dead Stock Detection",
    heading: "Turn Idle Inventory into Opportunity",
    description:
      "Identify slow-moving or non-moving inventory that ties up capital and storage space. The system highlights products with low turnover, helping businesses take corrective actions such as discounts, promotions, or liquidation. This improves cash flow, reduces holding costs, and ensures more efficient inventory management.",
    primaryBtn: "Talk to an expert",
    outlineBtn: "See how it works",
    image: "/assets/images/common/privacy-partner-second-img.avif",
    imageAlt: "Dead Stock Detection Illustration",
    reverse: true,
  },
];

// ─── SINGLE AGENT SECTION
function AgentSection({ agent }) {
  return (
    <section className="inventory-management-sec1-section">
      <div className="inventory-management-sec1-container">
        <div
          className={`inventory-management-sec1-row${
            agent.reverse ? " inventory-management-sec1-row--reverse" : ""
          }`}
        >
          {/* ── TEXT COLUMN ── */}
          <div className="inventory-management-sec1-first-column">
            <h2 className="inventory-management-sec1-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5 max-w-[500px]">
                {agent.titleHighlight}
              </span>{" "}
              <br />
             </h2>

            <p className="inventory-management-sec1-subtitle">
              {agent.description}
            </p>

            <div className="inventory-management-sec1-buttons">
              <button className="inventory-management-sec1-btn-primary">
                {agent.primaryBtn}{" "}
                <i className="icon icon-narrow unicon-arrow-right fw-bold" />
              </button>
              <button className="inventory-management-sec1-btn-outline">
                {agent.outlineBtn}{" "}
                <i className="icon icon-narrow unicon-arrow-right fw-bold" />
              </button>
            </div>
          </div>

          {/* ── IMAGE COLUMN ── */}
          <div className="inventory-management-sec1-second-column inventory-management-sec1-dot-grid">
            <img
              src={agent.image}
              alt={agent.imageAlt}
              className="inventory-management-sec1-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PAGE WRAPPER ─────────────────────────────────────────────────────────────
export default function InventoryManagementSec1() {
  return (
    <>
      {inventoryAgents.map((agent) => (
        <AgentSection key={agent.id} agent={agent} />
      ))}
    </>
  );
}