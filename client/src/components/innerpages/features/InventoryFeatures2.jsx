 import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BATCH_TABS = [
  {
    label: "Batch Lifecycle",
    title: "Batch Lifecycle Tracking",
    desc: "Track every batch from creation to final sale with complete visibility. Manage batch creation, stock adjustments, sales, expiry, and recalls — all with a detailed history. This ensures full traceability, helping businesses maintain compliance, improve accountability, and manage batch-level inventory with precision.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    features: [
      {
        title: "End-to-End Visibility",
        desc: "Track every batch from creation through adjustments, sales, and expiry.",
      },
      {
        title: "Detailed History",
        desc: "Maintain a complete log of all batch-level activity for compliance.",
      },
      {
        title: "Recall Management",
        desc: "Quickly identify and act on batches requiring recall.",
      },
      {
        title: "Full Traceability",
        desc: "Ensure accountability at every stage of the batch lifecycle.",
      },
    ],
  },
  {
    label: "FEFO Enforcement",
    title: "FEFO Enforcement",
    desc: "Ensure that the earliest expiring stock is always sold first with built-in FEFO validation. The system automatically checks batch expiry during every sales transaction, preventing incorrect stock usage. This reduces wastage, ensures compliance, and protects your business from selling expired or near-expiry products.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    features: [
      {
        title: "Automatic Expiry Validation",
        desc: "Check batch expiry at every sales transaction automatically.",
      },
      {
        title: "Reduced Wastage",
        desc: "Always move the earliest expiring stock first to minimize losses.",
      },
      {
        title: "Compliance Assurance",
        desc: "Meet regulatory requirements with enforced FEFO rules.",
      },
      {
        title: "Incorrect Usage Prevention",
        desc: "Block stock usage that violates first-expired-first-out logic.",
      },
    ],
  },
  {
    label: "Expiry Management",
    title: "Batch Expiry Management",
    desc: "Monitor expiry dates for every batch with automated alerts for near-expiry and expired stock. The system can quarantine expired items to prevent accidental sales. This helps businesses maintain product quality, reduce losses, and stay compliant with industry regulations.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    features: [
      {
        title: "Automated Expiry Alerts",
        desc: "Receive timely notifications for near-expiry and expired batches.",
      },
      {
        title: "Expired Stock Quarantine",
        desc: "Automatically isolate expired items to prevent accidental sales.",
      },
      {
        title: "Product Quality Control",
        desc: "Maintain high quality standards with proactive expiry monitoring.",
      },
      {
        title: "Regulatory Compliance",
        desc: "Stay compliant with industry standards through automated controls.",
      },
    ],
  },
  {
    label: "Recall Management",
    title: "Batch Recall Management",
    desc: "Quickly recall defective or affected batches by identifying all related transactions and customers. Notify impacted customers and take corrective action efficiently. This feature ensures faster response during quality issues, protects brand reputation, and helps meet compliance requirements.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    features: [
      {
        title: "Transaction Traceability",
        desc: "Identify all transactions linked to a recalled batch instantly.",
      },
      {
        title: "Customer Notifications",
        desc: "Alert impacted customers quickly and efficiently.",
      },
      {
        title: "Brand Protection",
        desc: "Respond to quality issues faster to protect your reputation.",
      },
      {
        title: "Compliance Ready",
        desc: "Meet recall compliance requirements with structured workflows.",
      },
    ],
  },
  {
    label: "Near-Expiry Discounts",
    title: "Near-Expiry Discount Rules",
    desc: "Automatically apply tiered discounts to products nearing expiry based on predefined rules. This helps clear inventory before it expires, improves cash flow, and reduces wastage. Businesses can optimize pricing strategies while maintaining control over margins and stock movement.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    features: [
      {
        title: "Tiered Discount Automation",
        desc: "Apply predefined discount tiers to near-expiry stock automatically.",
      },
      {
        title: "Improved Cash Flow",
        desc: "Clear inventory before expiry to recover value efficiently.",
      },
      {
        title: "Wastage Reduction",
        desc: "Minimize losses by moving near-expiry products proactively.",
      },
      {
        title: "Margin Control",
        desc: "Optimize pricing while keeping margin impact in check.",
      },
    ],
  },
  {
    label: "Batch Cost Tracking",
    title: "Batch Cost Tracking",
    desc: "Track cost and margins at the batch level for better financial visibility. Analyze profitability based on batch-specific purchase prices and sales performance. This helps businesses make informed pricing decisions and improve overall inventory profitability.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    features: [
      {
        title: "Batch-Level Costing",
        desc: "Track purchase costs individually per batch for precise analysis.",
      },
      {
        title: "Profitability Analysis",
        desc: "Compare batch costs against sales to measure margin per batch.",
      },
      {
        title: "Informed Pricing",
        desc: "Use batch cost data to set accurate and competitive prices.",
      },
      {
        title: "Financial Visibility",
        desc: "Gain granular insight into inventory value at the batch level.",
      },
    ],
  },
  {
    label: "Serialisation",
    title: "Serialisation",
    desc: "Track individual items using unique serial numbers with status management. Monitor each unit's lifecycle from purchase to sale or return. This is essential for high-value or regulated products, ensuring traceability, warranty tracking, and better inventory control at the unit level.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    features: [
      {
        title: "Unique Serial Tracking",
        desc: "Assign and track serial numbers for every individual unit.",
      },
      {
        title: "Unit Lifecycle Management",
        desc: "Monitor each item from purchase through sale or return.",
      },
      {
        title: "Warranty Tracking",
        desc: "Manage warranty periods and claims at the unit level.",
      },
      {
        title: "Regulated Product Control",
        desc: "Meet traceability requirements for high-value or regulated items.",
      },
    ],
  },
];

const InventoryFeatures2 = () => {
  const [activeBatchTab, setActiveBatchTab] = useState(0);
  const batchData = BATCH_TABS[activeBatchTab];

  return (
    <section className="inventory-feature2">
      <div className="inventory-feature2__header">
        <h2 className="inventory-feature2__title">
          <span className="inventory-feature2__title-highlight">
            Batch Tracking
          </span>{" "}
          & Expiry Management — FEFO Enforced
        </h2>
        <p className="inventory-feature2__desc">
          For pharma, food, chemicals, and any batch-sensitive business, The
          Eazy CRM enforces First-Expired-First-Out at the point of sale.
          Batches are tracked from creation to expiry, with automated alerts
          and quarantine for expired stock.
        </p>
      </div>

      <div className="inventory-feature2__tabs-wrapper">
        <div className="inventory-feature2__tabs">
          {BATCH_TABS.map((tab, idx) => (
            <button
              key={idx}
              className={`inventory-feature2__tab${
                activeBatchTab === idx
                  ? " inventory-feature2__tab--active"
                  : ""
              }`}
              onClick={() => setActiveBatchTab(idx)}
            >
              {activeBatchTab === idx && (
                <motion.div
                  layoutId="inventoryFeature2BatchActiveTab"
                  className="inventory-feature2__tab-active-bg"
                  transition={{
                    type: "spring",
                    bounce: 0.25,
                    duration: 0.6,
                  }}
                />
              )}
              <span className="inventory-feature2__tab-text">
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeBatchTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4 }}
          className="inventory-feature2__content"
        >
          <div className="inventory-feature2__image">
            <img src={batchData.image} alt={batchData.title} />
          </div>

          <div className="inventory-feature2__details">
            <h2 className="inventory-feature2__details-title-highlight">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {batchData.title}
              </span>{" "}
            </h2>

            <p className="inventory-feature2__details-desc">
              {batchData.desc}
            </p>
            <div className="inventory-feature2__features">
              {batchData.features.map((item, i) => (
                <div className="inventory-feature2__feature-card" key={i}>
                  <h4 className="inventory-feature2__feature-title">
                    {item.title}
                  </h4>
                  <p className="inventory-feature2__feature-desc">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default InventoryFeatures2;