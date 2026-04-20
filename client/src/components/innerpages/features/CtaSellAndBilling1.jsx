 import { Play, PlayCircle } from "lucide-react";

const CtaSellAndBilling1 = () => {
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
              Expenses Submitted. Approved. Accounted. In One Platform.
            </h2>
            <p className="sell-billing-cta-subtitle">
              The Eazy CRM handles your entire expense cycle without the
              spreadsheets.
            </p>

            <div className="sell-billing-cta-actions">
              <button className="sell-billing-cta-btn sell-billing-cta-btn--primary">
                <span className="sell-billing-cta-btn-icon">
                  <Play size={14} strokeWidth={2.5} fill="currentColor" />
                </span>
                Start Free Trial
              </button>
              <button className="sell-billing-cta-btn sell-billing-cta-btn--ghost">
                <span className="sell-billing-cta-btn-icon">
                  <PlayCircle size={16} strokeWidth={2} />
                </span>
                See Billing Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSellAndBilling1;