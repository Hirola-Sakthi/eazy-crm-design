

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  Settings,
  BarChart3,
  ShieldCheck,
  Layers,
  Plug,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

const TABS = [
  {
    label: "Pricing Rules",
    title: "Pricing Rules — Intelligent, Rule-Based Pricing Control",
    desc: "Define flexible pricing rules based on quantity, customer type, geography, product category, or any custom condition. Whether it's volume-based pricing, tiered pricing, or negotiated enterprise rates, the system automatically applies the correct logic during quote creation.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
    features: [
      { title: "Flexible Rule Configuration", desc: "Define pricing logic based on quantity, customer type, region, or custom conditions." },
      { title: "Automatic Price Application", desc: "Apply the correct pricing rules instantly during quote creation without manual input." },
      { title: "Support Complex Pricing Models", desc: "Handle volume-based, tiered, and customer-specific pricing with ease." },
      { title: "Consistent & Error-Free Pricing", desc: "Ensure every quote follows business rules, reducing errors and approval dependency." },
    ],
  },
  {
    label: "Dynamic Pricing",
    title: "Dynamic Pricing Engine — Real-Time Price Calculation",
    desc: "The dynamic pricing engine calculates prices instantly based on predefined rules, market conditions, and selected configurations. As sales reps build a quote, pricing updates in real time — reflecting discounts, bundles, taxes, and custom conditions automatically.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    features: [
      { title: "Real-Time Price Updates", desc: "Automatically recalculate pricing as products, quantities, or conditions change." },
      { title: "Rule-Based Calculations", desc: "Apply pricing logic, taxes, and discounts instantly without manual effort." },
      { title: "Eliminate Manual Work", desc: "Remove dependency on spreadsheets and reduce calculation errors." },
      { title: "Accurate & Up-to-Date Pricing", desc: "Ensure every quote reflects the latest pricing and business rules." },
    ],
  },
  {
    label: "Discount Management",
    title: "Discount Management — Controlled Flexibility Without Margin Loss",
    desc: "Enable flexible discounting while maintaining full control over profitability. The Eazy CRM supports percentage-based, fixed-value, tiered volume, and promotional discounts — all governed by predefined rules and approval thresholds.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    features: [
      { title: "Flexible Discount Types", desc: "Support percentage, fixed, tiered, and promotional discounts." },
      { title: "Approval-Based Control", desc: "Trigger approvals when discounts exceed defined limits." },
      { title: "Margin Protection", desc: "Ensure discounts stay within profitable boundaries." },
      { title: "Standardised Discounting", desc: "Maintain consistency across all deals and sales teams." },
    ],
  },
  {
    label: "Customer Discounts",
    title: "Customer Discounts — Personalized Pricing at Scale",
    desc: "Offer tailored pricing to specific customers or segments without creating complexity. Define customer-specific price lists, negotiated rates, or contract-based pricing agreements that are automatically applied during quoting.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0",
    features: [
      { title: "Customer-Specific Pricing", desc: "Define unique price lists for individual customers or segments." },
      { title: "Auto-Applied Agreements", desc: "Apply negotiated rates automatically during quote creation." },
      { title: "Consistent Pricing Rules", desc: "Maintain uniform pricing across repeat transactions." },
      { title: "Improved Customer Experience", desc: "Deliver personalised pricing quickly and accurately." },
    ],
  },
  {
    label: "Seasonal Pricing",
    title: "Seasonal Pricing — Adapt to Market Demand",
    desc: "Adjust pricing dynamically based on time-bound factors such as seasons, demand cycles, or market trends. Define start and end dates for pricing changes and automate their application during the relevant period.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
    features: [
      { title: "Time-Based Pricing Rules", desc: "Set pricing changes with defined start and end dates." },
      { title: "Demand-Based Adjustments", desc: "Align pricing with seasonal trends and market conditions." },
      { title: "Automated Price Application", desc: "Apply seasonal pricing without manual intervention." },
      { title: "Optimise Revenue Strategy", desc: "Maximise profits during peak demand and clear stock during slow periods." },
    ],
  },
  {
    label: "Promotional Campaigns",
    title: "Promotional Campaigns — Time-Bound Offers with Full Control",
    desc: "Run targeted promotional pricing campaigns with defined rules, durations, and tracking. Apply special pricing or discounts for specific products, customer segments, or campaigns — all within controlled timelines.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    features: [
      { title: "Campaign-Based Pricing", desc: "Create targeted offers for products or customer segments." },
      { title: "Defined Time Windows", desc: "Set start and end dates for promotional pricing." },
      { title: "Performance Tracking", desc: "Monitor campaign effectiveness and pricing impact." },
      { title: "Auto Revert Pricing", desc: "Restore original pricing automatically after campaign ends." },
    ],
  },
];

const ZunoVerticalFeature1 = () => {
  const defaultSectionContent = {
    titleHighlight: "Dynamic",
  };
  const sectionContent = defaultSectionContent;
  const [activeTab, setActiveTab] = useState(0);
  const data = TABS[activeTab];

  return (
    <section className="zuno-verticalfeature">
      <div className="zuno-verticalfeature__header">
        <h2 className="zuno-verticalfeature__title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
          Pricing That <br /> Protects Margins
        </h2>
        <p className="zuno-verticalfeature__desc">
          Pricing is where deals are won — or lost. The Eazy CRM's CPQ pricing
          engine ensures every quote reflects the right price, the right
          discount, and the right margin — automatically. By combining
          rule-based logic with real-time calculations, your sales team can
          confidently price deals without manual effort or risk.
        </p>
      </div>

      <div className="zuno-verticalfeature__tabs-wrapper">
        <div className="zuno-verticalfeature__tabs">
          {TABS.map((tab, idx) => (
            <button
              key={idx}
              className={`zuno-verticalfeature__tab ${
                activeTab === idx ? "zuno-verticalfeature__tab--active" : ""
              }`}
              onClick={() => setActiveTab(idx)}
            >
              {activeTab === idx && (
                <motion.div
                  layoutId="zunoVerticalfeatureActiveTab"
                  className="zuno-verticalfeature__tab-active-bg"
                  transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                />
              )}
              <span className="zuno-verticalfeature__tab-text">
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4 }}
          className="zuno-verticalfeature__content"
        >
          <div className="zuno-verticalfeature__image">
            <img src={data.image} alt={data.title} />
          </div>

          <div className="zuno-verticalfeature__details">
            <h3 className="zuno-verticalfeature__details-title">{data.title}</h3>
            <p className="zuno-verticalfeature__details-desc">{data.desc}</p>

            <div className="zuno-verticalfeature__features">
              {data.features.map((item, i) => (
                <div className="zuno-verticalfeature__feature-card" key={i}>
                  <h4 className="zuno-verticalfeature__feature-title">
                    {item.title}
                  </h4>
                  <p className="zuno-verticalfeature__feature-desc">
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

export default ZunoVerticalFeature1;