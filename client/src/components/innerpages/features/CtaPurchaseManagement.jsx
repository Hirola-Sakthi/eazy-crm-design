 const CtaPurchaseManagement = () => {
  return (
    <section className="hero-cta-wrapper">
      <div className="hero-cta-section">
        {/* Ripple rings */}
        <div className="hero-cta-rings" aria-hidden="true">
          <span className="hero-cta-ring" />
          <span className="hero-cta-ring" />
          <span className="hero-cta-ring" />
          <span className="hero-cta-ring" />
          <span className="hero-cta-ring" />
        </div>

        <div className="hero-cta-inner">
          <div className="hero-cta-content">
            <h2 className="hero-cta-title"> Control of Every Rupee You Spend</h2>
            <p className="hero-cta-subtitle">
              The Eazy CRM gives your procurement team end-to-end visibility and
              control.
            </p>

            <div className="hero-cta-actions">
              <button className="hero-cta-btn hero-cta-btn--primary">
                <span className="hero-cta-btn-icon">▶</span>
                Start Free Trial
              </button>
              <button className="hero-cta-btn hero-cta-btn--ghost">
                <span className="hero-cta-btn-icon">▷</span>
                See Purchase Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaPurchaseManagement;