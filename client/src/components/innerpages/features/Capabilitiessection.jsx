
import React, { useState } from "react";
 
 

const CapabilitiesSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="caps-section">
      {/* Ambient background noise */}
      <div className="caps-bg-noise" />

      <div className="caps-header">
        <div className="caps-header__eyebrow">
          <span className="caps-header__line" />
          <span className="caps-header__eyebrow-text">What We Do</span>
          <span className="caps-header__line" />
        </div>
        <h2 className="caps-header__title">
          <em className="caps-header__highlight">Core</em>
          <br />
          Capabilities
        </h2>
        <p className="caps-header__subtitle">
          We combine creativity, technology, and strategy to deliver powerful
          digital experiences that drive engagement, innovation, and measurable
          business growth.
        </p>
      </div>

       
    </section>
  );
};

export default CapabilitiesSection;