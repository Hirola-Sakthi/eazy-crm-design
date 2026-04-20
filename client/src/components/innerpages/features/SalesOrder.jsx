import React from "react";
import salesImg from "../../../../public/assets/images/common/sales-order-main-img.png";


export default function SalesOrder() {
      const defaultSectionContent = {
    titleHighlight: "Too Many Tools,",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="sales-order-section">
      <div className="sales-order-container">
        <div className="sales-order-row">

          {/* Left Column */}
          <div className="sales-order-content">
            <h2> <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}<br/>Too Much Chaos</h2>
            <p>
              Your sales team uses one CRM, finance runs on Tally, inventory sits in spreadsheets, and support happens on WhatsApp — but none of them are connected, costing you time, data, and money. Deals close but invoices are manual, stock runs low but finance reacts late, and customers churn while warning signs stay hidden across tools. The Eazy CRM fixes this — one platform, one source of truth, zero silos.
            </p>

            <div className="sales-order-btn-group">
              <button className="sales-order-btn sales-order-btn-primary">
                Explore Features
                <i className="icon icon-narrow unicon-arrow-right fw-bold" />
              </button>
            <span className="sales-order-outline-btn">See how it works</span>
            </div>
          </div>

          {/* Right Column */}
          <div className="sales-order-image">
            <img src={salesImg} alt="Sales Order" />
          </div>

        </div>
      </div>
    </section>
  );
}
