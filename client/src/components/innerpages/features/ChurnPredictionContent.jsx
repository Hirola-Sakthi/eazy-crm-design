import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ✅ Dynamic Data
const sections = [
  {
    title: "Performance Overview",
    desc: "We provide structured insights to help businesses grow faster and smarter.",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978",
  },
  {
    title: "Financial Insights",
    desc: "Clear and actionable financial data for better decisions.",
    img: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b",
  },
  {
    title: "Analytics & Reports",
    desc: "Track performance with real-time analytics and reporting tools.",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
  },
  {
    title: "Growth Strategy",
    desc: "Scale your business with powerful strategies and tools.",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
  },
];

export default function FullWidthCards() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".fw-card");

      cards.forEach((card) => {
        const img = card.querySelector("img");
        const content = card.querySelector(".fw-content");

        // TEXT animation
        gsap.fromTo(
          content,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
            },
          }
        );

        // IMAGE animation
        gsap.fromTo(
          img,
          { scale: 1.2 },
          {
            scale: 1,
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
            },
          }
        );

        // PARALLAX
        gsap.to(img, {
          y: -60,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="fw-section" ref={sectionRef}>
      <div className="fw-container">
        {sections.map((item, i) => (
          <div
            className={`fw-card ${i % 2 !== 0 ? "reverse" : ""}`}
            key={i}
          >
            {/* TEXT */}
            <div className="fw-content">
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
              <button>Learn More</button>
            </div>

            {/* IMAGE */}
            <div className="fw-image">
              <img src={item.img} alt="" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}