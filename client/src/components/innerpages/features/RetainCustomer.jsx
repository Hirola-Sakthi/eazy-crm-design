import React, { useEffect } from "react";
import "./features.css";

const featuresData = [
  {
    id: "card0",
    title: "Visual, Intuitive Data Analytics",
    img: "https://cdn.prod.website-files.com/689101ae9004544b003316c9/6894f1227825db01974e4077_Frame%202147228973-p-800.webp",
    desc: "Quam pharetra metus curabitur dignissim aliquam."
  },
  {
    id: "card1",
    title: "Efficient Contact Management",
    img: "https://cdn.prod.website-files.com/689101ae9004544b003316c9/6894f389309eda04a85426ba_Frame%202147229143%20(2)-p-800.webp",
    desc: "Viverra tincidunt dui turpis sed enim tincidunt."
  },
  {
    id: "card2",
    title: "Advanced Contact Handling",
    img: "https://cdn.prod.website-files.com/689101ae9004544b003316c9/68a08d4b36d34c60b9931572_Group%202147226634%20(1).svg",
    desc: "Enim arcu non aliquam eu blandit ipsum."
  },
  {
    id: "card3",
    title: "AI-Powered Task Scheduler",
    img: "https://cdn.prod.website-files.com/689101ae9004544b003316c9/6894f35188ba85e0121a1e3e_Frame%202147229143%20(1)-p-800.webp",
    desc: "Fermentum in ullamcorper ut aenean odio."
  },
 {
    id: "card3",
    title: "AI-Powered Task Scheduler",
    img: "https://cdn.prod.website-files.com/689101ae9004544b003316c9/6894f35188ba85e0121a1e3e_Frame%202147229143%20(1)-p-800.webp",
    desc: "Fermentum in ullamcorper ut aenean odio."
  },
 {
    id: "card3",
    title: "AI-Powered Task Scheduler",
    img: "https://cdn.prod.website-files.com/689101ae9004544b003316c9/6894f35188ba85e0121a1e3e_Frame%202147229143%20(1)-p-800.webp",
    desc: "Fermentum in ullamcorper ut aenean odio."
  },
 {
    id: "card3",
    title: "AI-Powered Task Scheduler",
    img: "https://cdn.prod.website-files.com/689101ae9004544b003316c9/6894f35188ba85e0121a1e3e_Frame%202147229143%20(1)-p-800.webp",
    desc: "Fermentum in ullamcorper ut aenean odio."
  },



];

const Features = () => {
  useEffect(() => {
    const wrap = document.querySelector(".feature-sticky-wrap");
    const cards = document.querySelectorAll(".feature-card");

    if (!wrap || cards.length === 0) return;

    const TOTAL = cards.length;
    const STEPS = TOTAL - 1;
    const BEHIND_SCALE = 0.92;

    // Initial setup (make the last card the base so we can animate in reverse)
    cards.forEach((card, i) => {
      const revIndex = TOTAL - 1 - i;
      card.style.zIndex = TOTAL - i;

      if (revIndex === 0) {
        // the last DOM card becomes the base (in-flow)
        card.style.position = "relative";
      } else {
        card.style.position = "absolute";
        card.style.top = "0";
        card.style.left = "0";
        card.style.width = "100%";
      }
    });

    const lerp = (a, b, t) => a + (b - a) * t;
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
    const ease = (t) => 1 - Math.pow(1 - t, 3); // smoother

    function onScroll() {
      const rect = wrap.getBoundingClientRect();
      const viewH = window.innerHeight;

      const scrolled = clamp(-rect.top + viewH * 0.1, 0, rect.height - viewH);
      const globalP =
        rect.height - viewH > 0 ? scrolled / (rect.height - viewH) : 0;

      const segSize = 1 / STEPS;

      // iterate and compute transforms using reversed order so cards animate one-by-one in reverse
      cards.forEach((card, i) => {
        const revIndex = TOTAL - 1 - i; // 0..STEPS

        if (revIndex === 0) {
          // base card scales slightly when the first segment progresses
          const p = clamp(globalP / segSize, 0, 1);
          card.style.transform = `scale(${lerp(1, BEHIND_SCALE, ease(p))})`;
          card.style.opacity = 1;
          return;
        }

        const segStart = (revIndex - 1) * segSize;
        const localP = clamp((globalP - segStart) / segSize, 0, 1);

        const ty = lerp(100, 0, ease(localP));

        let sc = 1;
        if (revIndex < STEPS) {
          const nextP = clamp((globalP - revIndex * segSize) / segSize, 0, 1);
          sc = lerp(1, BEHIND_SCALE, ease(nextP));
        }

        const opacity = clamp(localP * 1.2, 0, 1);

        card.style.transform = `translateY(${ty}vh) scale(${sc})`;
        card.style.opacity = opacity;
      });
    }

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          onScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll);

    // run once to set initial positions
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="retain-customer-section">
      <div className="container">
        <div className="feature-grid">

          {/* LEFT */}
          <div className="feature-left">
            <div className="header-content-wrapper sticky">
              <h2 className="section-heading">
                Powerful <span className="highlight-text">Features</span> That Save You Time
              </h2>

              <p className="paragraph-regular">
                Learn how to optimize workflows, boost sales, and improve customer retention.
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="feature-sticky-wrap">
            <div className="feature-card-list">
              {featuresData.map((feature) => (
                <div className="feature-card" key={feature.id}>
                  <img src={feature.img} alt={feature.title} />
                  <h3>{feature.title}</h3>
                  <p>{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;