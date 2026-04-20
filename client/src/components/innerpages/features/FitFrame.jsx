import React from "react";

const cardData = [
  {
    img: "/assets/images/common/fit-frame-icon-1.jpg",
    title: "Easy setup",
    desc: "Set up your profile and goals in just a few taps and start tracking progress right away.",
  },
  {
    img: "/assets/images/common/fit-frame-icon-2.jpg",
    title: "Add goals",
    desc: "Set simple daily or weekly goals that keep you focused and moving forward daily.",
  },
  {
    img: "/assets/images/common/fit-frame-icon-3.jpg",
    title: "Track results",
    desc: "See your activity update in real time with clean, easy to read charts.",
  },
  {
    img: "/assets/images/common/fit-frame-icon-4.jpg",
    title: "Reach goals",
    desc: "Hit your goals, celebrate progress, and build steady long term habits.",
  },
];

export default function FitFrame() {
  const defaultSectionContent = {
    titleHighlight: "Start",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="fit-frame-section">
      <div className="fit-frame-container">
        <div className="fit-frame-first-column">
          <div className="fit-frame-content">
            <div className="d-flex align-items-center justify-start pay-fast-minititle">
              <div className="cstack gap-1 py-1 px-2 border rounded-pill">
                <span className="d-inline-block w-4px h-4px rounded-circle bg-primary dark:bg-secondary" />
                <span className="fs-8 fw-bold text-uppercase text-black">
                  HOW IT WORKS
                </span>
              </div>
            </div>
            <h2 className="fit-frame-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              your fitness
              <br /> journey in minutes
            </h2>
            <p className="fit-frame-desc">
              Fitframe makes staying active simple. Set your goals, stay
              motivated with gentle reminders, track your progress with clear
              stats, and move toward achievements that feel genuinely rewarding
              every day.
            </p>
            <div className="fit-frame-buttons">
              <button className="fit-frame-btn-primary">
                Get Started{" "}
              </button>
            </div>
          </div>
        </div>
        <div className="fit-frame-second-column">
          {cardData.map((item, index) => (
            <div key={index} className="fit-frame-card">
              <div className="fit-frame-card-inner">
                <img
                  src={item.img}
                  alt={item.title}
                  className="fit-frame-card-img"
                />
                <div>
                  <h5 className="fit-frame-card-title">{item.title}</h5>
                  <p className="fit-frame-card-desc">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
