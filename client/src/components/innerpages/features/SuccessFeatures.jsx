import React, { useEffect, useRef, useState } from "react";
import { Megaphone, Youtube, Rocket, Briefcase, Check } from "lucide-react";

const TABS = [
  {
    id: "marketers",
    icon: <Megaphone size={22} strokeWidth={1.5} />,
    title: "Marketers",
    text: "Social media ad videos in minutes",
    heading: "Create Social Media Ad Videos in Minutes",
    description:
      "Turn your campaign ideas into scroll-stopping visuals — instantly.",
    stats: [
      "5× faster campaign video production",
      "82% higher engagement on AI-crafted ads",
      "40% lower cost per creative",
    ],
    badge: "Launch faster. Engage smarter. Market with AI.",
    image: "https://cdn.prod.website-files.com/...tab-01.webp",
  },
  {
    id: "youtubers",
    icon: <Youtube size={22} strokeWidth={1.5} />,
    title: "YouTubers",
    text: "Script, edit, and upload faster.",
    heading: "Script, Edit & Upload Faster",
    description: "Go from idea to published video in record time.",
    stats: ["3× faster workflow", "AI script generation", "Auto thumbnails"],
    badge: "Grow your channel faster.",
    image: "https://cdn.prod.website-files.com/...tab-02.webp",
  },
  {
    id: "startups",
    icon: <Rocket size={22} strokeWidth={1.5} />,
    title: "Startups",
    text: "Explain your idea visually.",
    heading: "Pitch Your Startup Visually",
    description:
      "Create powerful explainer videos that simplify complex ideas.",
    stats: [
      "Investor-ready videos",
      "Better product understanding",
      "No design team needed",
    ],
    badge: "Pitch smarter. Launch faster.",
    image: "https://cdn.prod.website-files.com/...tab-03.webp",
  },
  {
    id: "agencies",
    icon: <Briefcase size={22} strokeWidth={1.5} />,
    title: "Agencies",
    text: "Deliver branded content at scale.",
    heading: "Scale Content Production",
    description:
      "Produce branded video content for multiple clients efficiently.",
    stats: ["10× output", "Brand consistency", "Faster delivery"],
    badge: "Scale without limits.",
    image: "https://cdn.prod.website-files.com/...tab-04.webp",
  },
];

function getStackClass(tabIndex, activeIndex, total) {
  if (tabIndex === activeIndex) return "is-active";
  const diff = (tabIndex - activeIndex + total) % total;
  if (diff === 1) return "stack-1";
  if (diff === 2) return "stack-2";
  if (diff === 3) return "stack-3";
  return "stack-hidden";
}

export default function SuccessFeatures() {
  const [active, setActive] = useState(0);
  const titleRef = useRef(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="tab-section">
      <div className="tab-section-container">

        <div ref={titleRef} className="section-title-center">
          <h2>Perfect for Any Type of Content Creator</h2>
        </div>

        <div className="tabs-menu">
          {TABS.map((tab, i) => (
            <button
              key={tab.id}
              className={`tab-link ${active === i ? "is-active" : ""}`}
              onClick={() => setActive(i)}
            >
              {tab.icon}
              <div>
                <div>{tab.title}</div>
                <div>{tab.text}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="tabs-content">
          <div className="tabs-stack">
            {TABS.map((tab, i) => (
              <div
                key={tab.id}
                className={`tab-pane ${getStackClass(i, active, TABS.length)}`}
              >
                <div className="tab-card">
                  <div className="tab-card-left">
                    <h3>{tab.heading}</h3>
                    <p>{tab.description}</p>

                    {tab.stats.map((stat, si) => (
                      <div key={si} className="tab-content-list">
                        <Check size={16} />
                        {stat}
                      </div>
                    ))}
                  </div>

                  <div className="tab-card-right">
                    <img src={tab.image} alt={tab.title} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}