 const CtaSellAndBilling = () => {
  return (
    <section className="sell-billing-cta-wrapper">
      <div className="sell-billing-cta-section">
        {/* Ripple rings */}
        <div className="sell-billing-cta-rings" aria-hidden="true">
          <span className="sell-billing-cta-ring" />
          <span className="sell-billing-cta-ring" />
          <span className="sell-billing-cta-ring" />
          <span className="sell-billing-cta-ring" />
          <span className="sell-billing-cta-ring" />
        </div>

        <div className="sell-billing-cta-inner">
          <div className="sell-billing-cta-content">
            <h2 className="sell-billing-cta-title">
              Stop Raising Invoices Manually
            </h2>
            <p className="sell-billing-cta-subtitle">
              Let The Eazy CRM connect your sales and billing in one seamless flow.
            </p>

            <div className="sell-billing-cta-actions">
              <button className="sell-billing-cta-btn sell-billing-cta-btn--primary">
                <span className="sell-billing-cta-btn-icon">▶</span>
                Start Free Trial
              </button>
              <button className="sell-billing-cta-btn sell-billing-cta-btn--ghost">
                <span className="sell-billing-cta-btn-icon">▷</span>
                See Billing Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSellAndBilling;