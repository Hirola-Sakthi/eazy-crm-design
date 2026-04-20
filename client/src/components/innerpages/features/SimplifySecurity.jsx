import React from "react";
import { ArrowRight } from "lucide-react";
import CardImg1 from "/assets/images/common/simpliffy-security-card-img-1.webp";
import CardImg2 from "/assets/images/common/simpliffy-security-card-img-2.webp";
import CardImg3 from "/assets/images/common/simpliffy-security-card-img-3.webp";

const securityData = [
  {
    title: "Advanced Protection",
    desc: "Monitor threats, prevent attacks, and stay secure with real-time protection.",
    img: CardImg1,
  },
  {
    title: "Threat Detection",
    desc: "Identify vulnerabilities early with intelligent threat analysis.",
    img: CardImg2,
  },
  {
    title: "Data Security",
    desc: "Protect sensitive data with enterprise-grade encryption and controls.",
    img: CardImg3,
  },
];

export default function SimplifySecurity() {
      const defaultSectionContent = {
    titleHighlight: "Simplify",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="simplify-security">
      <div className="simplify-security-container">

        <div className="simplify-security-content">
          <h2 className="simplify-security-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
               Your Security
            </h2>
          <p className="simplify-security-desc">
           Whether you’re working toward your first SOC 2 audit or running a security and compliance program at enterprise scale, we're here to do the heavy lifting.
          </p>
        </div>

        <div className="simplify-security-list">
          {securityData.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <div className="simplify-security-row" key={index}>

                {isEven && (
                  <div className="simplify-security-row-image">
                    <img src={item.img} alt={item.title} />
                  </div>
                )}

                <div className="simplify-security-row-card">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>

                  <a href="#" className="simplify-security-link">
                    Learn more <ArrowRight size={18} />
                  </a>
                </div>

                {!isEven && (
                  <div className="simplify-security-row-image">
                    <img src={item.img} alt={item.title} />
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
