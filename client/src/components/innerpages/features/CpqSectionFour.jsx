import React from "react";
import { ShieldCheck, Rocket, Layers, Settings } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck size={28} />,
    title: "Enterprise Security",
    desc: "Advanced protection with enterprise-grade security standards.",
  },
  {
    icon: <Rocket size={28} />,
    title: "High Performance",
    desc: "Optimized speed and scalability for growing businesses.",
  },
  {
    icon: <Layers size={28} />,
    title: "Modular Design",
    desc: "Flexible architecture that adapts to your needs.",
  },
  {
    icon: <Settings size={28} />,
    title: "Easy Customization",
    desc: "Configure features effortlessly with full control.",
  },
];

const CpqSectionFour = () => {
  const defaultSectionContent = {
    titleHighlight: "World-Class",
  };

  const sectionContent = defaultSectionContent;
  return (
    <section className="cpq-section-four">
      <div className="cpq-section-four-container">
        <div className="cpq-section-four-header">
          <h2 className="cpq-section-four-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
            <br />
            CPQ Capabilities
          </h2>
          <p className="cpq-section-four-desc">
            Designed to deliver performance, scalability, and enterprise-grade
            reliability.
          </p>
        </div>
        <div className="cpq-section-four-card-grid">
          {features.map((item, index) => (
            <div key={index} className="cpq-section-four-card">
              <div className="cpq-section-four-card-overlay"></div>

              <div className="cpq-section-four-card-content">
                <div className="cpq-section-four-icon">{item.icon}</div>
                <h4 className="cpq-section-four-card-title">{item.title}</h4>
                <p className="cpq-section-four-card-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CpqSectionFour;
