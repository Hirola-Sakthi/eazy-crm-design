import React, { useState } from "react";
import { Zap, Layers, BarChart3 } from "lucide-react";

const features = [
  {
    id: 1,
    icon: <Zap size={22} />,
    title: "Customisable Templates",
    desc: "Design templates with logos, layouts, and terms tailored to your brand.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
  },
  {
    id: 2,
    icon: <Layers size={22} />,
    title: "Consistent Branding",
    desc: "Ensure every quote follows a professional and uniform format.",
    image: "https://images.unsplash.com/photo-1556155092-490a1ba16284",
  },
  {
    id: 3,
    icon: <BarChart3 size={22} />,
    title: "Flexible Content Control",
    desc: "Adapt templates for different products, services, or customer segments.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
  },
  {
    id: 4,
    icon: <BarChart3 size={22} />,
    title: "Professional Presentation",
    desc: "Deliver polished, client-ready proposals that build trust and credibility.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692",
  },
];

const ContactManagementSeven = () => {
  const [active, setActive] = useState(features[0]);

  return (
    <section className="contact-management-seven">
      <div className="contact-management-seven__container">
        <div className="contact-management-seven__content">
          <div className="contact-management-seven__image">
            <img src={active.image} alt={active.title} />
          </div>
          <div className="contact-management-seven__features">
            <div className="contact-management-seven__features-header">
              <h3 className="contact-management-seven__features-title">
               Quote Templates — Consistent, Branded Proposals
              </h3>
              <p className="contact-management-seven__features-desc">
                Design and use customizable quote templates that reflect your brand identity, including logos, layouts, terms, and conditions. Standardize how quotes are presented across your organization while allowing flexibility for different products or customer segments.
              </p>
            </div>
            {features.map((item) => (
              <div
                key={item.id}
                className={`contact-management-seven-feature-card ${
                  active.id === item.id ? "active" : ""
                }`}
                onClick={() => setActive(item)}
              >
                <div className="contact-management-seven-feature-card__icon">{item.icon}</div>
                <div className="contact-management-seven-feature-card__text">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactManagementSeven;
