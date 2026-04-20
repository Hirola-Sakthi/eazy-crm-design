import React from "react";
import {
  MonitorCog,
  Cloud,
  ShieldCheck,
  RefreshCw,
  Play
} from "lucide-react";

const cards = [
  {
    icon: <MonitorCog size={28} />,
    title: "IT Consultancy",
    desc: "Professional guidance to optimize your IT infrastructure.",
    dark: true
  },
  {
    icon: <Cloud size={28} />,
    title: "Cloud Computing",
    desc: "Scalable cloud solutions for modern enterprises.",
    dark: false
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Cyber Security",
    desc: "Advanced threat protection and data security.",
    dark: false
  },
  {
    icon: <RefreshCw size={28} />,
    title: "Backup & Recovery",
    desc: "Reliable backup systems and disaster recovery.",
    dark: true
  }
];

const CpqSectionFifteen = () => {
  const defaultSectionContent = {
    titleHighlight: "Custom IT",
  };
  const sectionContent = defaultSectionContent;

  return (
    <section className="cpq-section-fifteen">
      <div className="cpq-section-fifteen__container">
        <div className="cpq-section-fifteen__grid">
          
          <div className="cpq-section-fifteen__content">
            <div className="d-flex align-items-center">
                <div className="cstack gap-1 py-1 px-2 border rounded-pill">
                  <span className="d-inline-block w-4px h-4px rounded-circle bg-primary dark:bg-secondary" />
                  <span className="fs-8 fw-bold text-uppercase text-black">
                    Solutions
                  </span>
                </div>
              </div>

            <h2 className="cpq-section-fifteen__title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              Solutions<br />for Your Business
            </h2>

            <p className="cpq-section-fifteen__desc">
              Our experienced team delivers innovative and reliable IT services tailored to your business needs, ensuring scalability, performance, and security—so you can focus on growth while we manage the technology that powers your success.
            </p>

            <div className="cpq-section-fifteen__play">
              <button className="cpq-section-fifteen__play-btn">
                <Play size={18} />
              </button>
              <span>Watch Overview</span>
            </div>

            <span className="cpq-section-fifteen__bg-text">
              The Eazy CRM
            </span>
          </div>

          <div className="cpq-section-fifteen__cards">
            {cards.map((card, i) => (
              <div
                key={i}
                className={`cpq-section-fifteen__card ${
                  card.dark ? "dark" : ""
                }`}
              >
                <div className="cpq-section-fifteen__card-icon">
                  {card.icon}
                </div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CpqSectionFifteen;