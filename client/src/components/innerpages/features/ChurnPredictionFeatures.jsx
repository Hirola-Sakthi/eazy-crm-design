import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { title: "Check account", desc: "View balances instantly" },
  { title: "Choose contact", desc: "Pick who to pay" },
  { title: "Enter amount", desc: "Quick and simple" },
  { title: "Confirm", desc: "Verify details" },
  { title: "Send money", desc: "Fast transaction" },
  { title: "Track status", desc: "Real-time updates" },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".timeline-card");
      const dots = gsap.utils.toArray(".timeline-dot");

      // Animate cards
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );

        // Dot activation
        gsap.to(dots[i], {
          background: "#1338be",
          scale: 1.3,
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Progress line animation
      gsap.to(".timeline-line-fill", {
        width: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="timeline-section" ref={sectionRef}>
      <div className="container">

        <div className="header">
          <span className="badge">How it works</span>
          <h2>Send money in simple steps</h2>
        </div>

        {/* TIMELINE */}
        <div className="timeline">

          {/* LINE */}
          <div className="timeline-line">
            <div className="timeline-line-fill"></div>
          </div>

          {/* DOTS */}
          <div className="timeline-dots">
            {steps.map((_, i) => (
              <div className="timeline-dot" key={i}></div>
            ))}
          </div>

          {/* CARDS */}
          <div className="timeline-cards">
            {steps.map((item, i) => (
              <div className="timeline-card" key={i}>
                <span>STEP {i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}