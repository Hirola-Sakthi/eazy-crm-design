import { useState, useEffect, useRef } from "react";


// ── Meta tags ──
if (typeof document !== "undefined") {
  // Title
  document.title = "Customer Success Management Software India | The Eazy CRM";

  // Meta description
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement("meta");
    metaDesc.name = "description";
    document.head.appendChild(metaDesc);
  }
  metaDesc.content =
    "Monitor health scores, track renewals, predict churn, and run NPS surveys with The Eazy CRM's built-in CSM module. Keep customers for life.";
}

function CustomerSuccessHero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollPos, setScrollPos] = useState(0);
  const sparksRef = useRef([]);
  const containerRef = useRef(null);
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const buttonsRef = useRef(null);
  const statsRef = useRef(null);

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      setMousePos({ x: clientX, y: clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Scroll parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollPos(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Generate animated sparks
  useEffect(() => {
    const particles = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 3 + 0.5,
        duration: Math.random() * 4 + 3,
        delay: Math.random() * 1,
        opacity: Math.random() * 0.5 + 0.1,
        offsetX: (Math.random() - 0.5) * 100,
      });
    }
    sparksRef.current = particles;
  }, []);

  return (
    <section className="csh-hero-section" ref={containerRef}>
      {/* Animated sparks/particles */}
      <div className="csh-particles-container">
        {sparksRef.current.map((particle) => (
          <div
            key={particle.id}
            className="csh-particle"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
              "--offset-x": `${particle.offsetX}px`,
            }}
          ></div>
        ))}
      </div>

      {/* Parallax effect elements */}
      <div
        ref={blob1Ref}
        className="csh-parallax-blob blob-1"
        style={{
          transform: `translate(${mousePos.x * 0.03 + scrollPos * 0.1}px, ${mousePos.y * 0.03 - scrollPos * 0.05}px) rotate(${scrollPos * 0.1}deg)`,
        }}
      ></div>
      <div
        ref={blob2Ref}
        className="csh-parallax-blob blob-2"
        style={{
          transform: `translate(${mousePos.x * -0.025 + scrollPos * -0.08}px, ${mousePos.y * -0.025 + scrollPos * 0.08}px) rotate(${scrollPos * -0.15}deg)`,
        }}
      ></div>

      {/* Main content */}
      <div className="csh-hero-content">
        <h1 ref={titleRef} className="csh-title">
          <span className="csh-title-line">Proactively Retain and Grow</span>
          <br />
          <span className="csh-title-line">Customers with Built-In&nbsp;</span>
          <span className="csh-title-accent csh-title-line">CSM</span>
        </h1>

        <p ref={descriptionRef} className="csh-description csh-description-animated">
          Acquiring a customer is expensive. Losing one is more expensive. The Eazy CRM's Customer Success module gives your CSM team real-time visibility into every account's health — so they can act before a customer churns, not after. Health scores, renewal tracking, NPS surveys, success plans, and AI-powered recommendations are all built in.
        </p>

        <div ref={buttonsRef} className="csh-buttons">
          <button className="csh-primary-btn csh-btn-animated">Start Free Trial</button>
          <button className="csh-secondary-btn csh-btn-animated">View Features →</button>
        </div>


      </div>
    </section>
  );
}

export default CustomerSuccessHero;
