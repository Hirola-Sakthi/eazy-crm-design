import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: "01",
    title: "Simple Booking",
    desc: "Effortlessly schedule a consultation to discuss your business needs.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
  },
  {
    id: "02",
    title: "Tailored Strategy",
    desc: "We analyze your goals and create a customized strategy.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    reverse: true,
  },
  {
    id: "03",
    title: "Continuous Support",
    desc: "We provide ongoing support for long-term success.",
    img: "https://images.unsplash.com/photo-1559027615-cd4628902d4a",
  },
];

export default function HowItWorksUltra() {
  const containerRef = useRef();
  const lineRef = useRef();

  useEffect(() => {
    const stepsEl = gsap.utils.toArray(".step");

    /* 🔥 PROGRESS LINE FILL */
    gsap.fromTo(
      lineRef.current,
      { height: "0%" },
      {
        height: "100%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      }
    );

    /* 🔥 STEP ANIMATION */
    stepsEl.forEach((step) => {
      gsap.fromTo(
        step,
        { opacity: 0, y: 100, scale: 0.95, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1,
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
            end: "top 50%",
            scrub: true,
          },
        }
      );

      /* 🔥 PARALLAX IMAGE */
      const img = step.querySelector("img");

      gsap.to(img, {
        y: -80,
        scrollTrigger: {
          trigger: step,
          scrub: true,
        },
      });
    });
  }, []);

  return (
    <section className="how-section">
      <div className="container">

        {/* HEADER */}
        <div className="how-header">
          <span className="tag">● How it works</span>
          <h2>A proven process to achieve your biggest goals</h2>
          <button className="primary-btn">Get in touch →</button>
        </div>

        {/* TIMELINE */}
        <div className="timeline-wrapper" ref={containerRef}>
          <div className="timeline-bg" />
          <div className="timeline-fill" ref={lineRef} />

          {steps.map((step, i) => (
            <div
              key={i}
              className={`step ${step.reverse ? "reverse" : ""}`}
            >
              {/* IMAGE */}
              <div className="step-image">
                <img src={step.img} alt="" />
              </div>

              {/* DOT */}
              <div className="step-center">
                <div className="dot">{step.id}</div>
              </div>

              {/* TEXT */}
              <div className="step-text">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
                <a href="#" className="link-btn">
                  Discover More →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}