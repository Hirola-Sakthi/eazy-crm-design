const Inventorycta1 = () => {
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
            <h2 className="hero-cta-title">
              Take Full Control of Your Inventory
            </h2>
            <p className="hero-cta-subtitle">
              From warehouse to customer — The Eazy CRM tracks every unit in
              real time.
            </p>

            <div className="hero-cta-actions">
              <button className="hero-cta-btn hero-cta-btn--primary">
                <span className="hero-cta-btn-icon">▶</span>
                Start Free Trial
              </button>
              <button className="hero-cta-btn hero-cta-btn--ghost">
                <span className="hero-cta-btn-icon">▷</span>
                See Inventory Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Inventorycta1;
