 import React from "react";

const InventoryBanner1 = () => {
  return (
    <div className="inventory-banner1-panel">
      <div className="inventory-banner1">
        <h2 className="inventory-banner1-premium-title">
          <span className="inventory-banner1-highlight-quote">
            &nbsp; Enterprise Inventory Management &nbsp;
          </span>
          <br />
          with Batch Tracking &{" "}
          <span className="inventory-banner1-highlight-brand">AI Forecasting</span>
        </h2>
        <p>
          Inventory errors are expensive — expired stock, stockouts,
          overstocking, and unfulfilled orders all hurt your bottom line. The{" "}
          <span className="inventory-banner1-highlight-brand">Eazy CRM's</span>{" "}
          inventory module brings enterprise-grade warehouse management to
          growing businesses: real-time stock tracking, full batch lifecycle
          management, FEFO enforcement, barcode scanning, and{" "}
          <span className="inventory-banner1-highlight-brand">
            AI-powered demand forecasting
          </span>{" "}
          — all connected to your sales and purchase flows.
        </p>
      </div>
    </div>
  );
};

export default InventoryBanner1;