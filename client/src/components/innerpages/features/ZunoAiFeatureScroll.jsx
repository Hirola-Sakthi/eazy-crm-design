 import React from "react";
import {
  Wand2,
  Filter,
  Sparkles,
  ShieldCheck,
  Rocket,
  Layers
} from "lucide-react";
 
const cardData1 = [
  {
    title: "Step-by-Step Guidance",
    desc: "Guide sales reps through a structured configuration journey, making complex product setups easy to understand and execute.",
    icon: Wand2
  },
  {
    title: "Dynamic Option Filtering",
    desc: "Display only relevant options based on previous selections, reducing clutter and eliminating decision fatigue.",
    icon: Filter
  },
  {
    title: "Smart Recommendations",
    desc: "Automatically suggest compatible products, upgrades, or add-ons to improve configuration quality and deal value.",
    icon: Sparkles
  }
];

const cardData2 = [
  {
    title: "Error Prevention",
    desc: "Validate selections in real time to prevent invalid combinations and ensure technically correct configurations.",
    icon: ShieldCheck
  },
  {
    title: "Faster Onboarding",
    desc: "Enable new sales reps to start selling quickly with intuitive, guided workflows that require minimal training.",
    icon: Rocket
  },
  {
    title: "Consistent Selling",
    desc: "Standardise how products are configured across teams, ensuring uniformity and reducing dependency on individual expertise.",
    icon: Layers
  }
];

const allCards = [...cardData1, ...cardData2];

const ZunoAiFeaturesScroll = () => {
  const sectionContent = {
    titleHighlight: "Configuration"
  };

  return (
    <section className="zuno-ai-featuresscroll">
      <div className="zuno-ai-featuresscroll__container">

        {/* LEFT */}
        <div className="zuno-ai-featuresscroll__left">
          <h2>
            <span className="zuno-ai-featuresscroll__highlight">
              {sectionContent.titleHighlight}
            </span>{" "}
            Engine Guided Selling for Faster Decisions
          </h2>
          <p>
            The configuration engine acts as a guided selling assistant for your
            sales team. Instead of manually figuring out product combinations,
            reps are taken through a structured, intuitive flow.
          </p>
          <img
            src="https://images.unsplash.com/photo-1618477247222-acbdb0e159b3"
            alt="CPQ Dashboard"
          />
        </div>

        {/* DESKTOP / TABLET ONLY — col 1 (hidden ≤768px) */}
        <div className="zuno-ai-featuresscroll__col">
          <div className="zuno-ai-featuresscroll__scroll">
            <div className="zuno-ai-featuresscroll__scroll-track zuno-ai-featuresscroll__scroll-up">
              {[...cardData1, ...cardData1].map((item, i) => (
                <div className="zuno-ai-featuresscroll__card" key={i}>
                  <div className="zuno-ai-featuresscroll__card-icon">
                    <item.icon size={20} />
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP / TABLET ONLY — col 2 (hidden ≤768px) */}
        <div className="zuno-ai-featuresscroll__col">
          <div className="zuno-ai-featuresscroll__scroll">
            <div className="zuno-ai-featuresscroll__scroll-track zuno-ai-featuresscroll__scroll-down">
              {[...cardData2, ...cardData2].map((item, i) => (
                <div className="zuno-ai-featuresscroll__card" key={i}>
                  <div className="zuno-ai-featuresscroll__card-icon">
                    <item.icon size={20} />
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* MOBILE ONLY (≤768px) — single horizontal swipe strip */}
        <div className="zuno-ai-featuresscroll__mobile-outer">
          <div className="zuno-ai-featuresscroll__mobile-wrap">
            <div className="zuno-ai-featuresscroll__mobile-scroll">
              <div className="zuno-ai-featuresscroll__mobile-track">
                {allCards.map((item, i) => (
                  <div className="zuno-ai-featuresscroll__card" key={i}>
                    <div className="zuno-ai-featuresscroll__card-icon">
                      <item.icon size={18} />
                    </div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ZunoAiFeaturesScroll;