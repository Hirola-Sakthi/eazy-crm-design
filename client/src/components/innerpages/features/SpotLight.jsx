import React, { useEffect, useRef } from "react";
import bgImg from "/assets/images/common/spot-light-bg-img.png";

export default function SpotLight() {
  const sectionRef = useRef(null);
  const leftInnerRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftInnerRef.current;

    const headerOffset = 120;
    const minWidth = 1440;
    const bottomGap = 120;

    const resetStyles = () => {
      left.style.position = "relative";
      left.style.top = "0";
      left.style.width = "auto";
    };

    const onScroll = () => {
      if (window.innerWidth < minWidth) {
        resetStyles();
        return;
      }

      const sectionRect = section.getBoundingClientRect();
      const leftHeight = left.offsetHeight;
      const sectionHeight = section.offsetHeight;
      if (
        sectionRect.top <= headerOffset &&
        sectionRect.bottom > leftHeight + headerOffset + bottomGap
      ) {
        left.style.position = "fixed";
        left.style.top = `${headerOffset}px`;
        left.style.width = `${left.parentElement.offsetWidth}px`;
      } else if (sectionRect.bottom <= leftHeight + headerOffset + bottomGap) {
        left.style.position = "absolute";
        left.style.top = `${sectionHeight - leftHeight - bottomGap}px`;
      } else {
        resetStyles();
      }
    };

    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const cardData = [
    {
      title: "AI Lead Scoring ",
      desc: "Configurable rules with score history and A/B model testing.",
      cardImg: "/assets/images/common/spot-light-card-img-1.png",
    },
    {
      title: "Lead Status Workflow ",
      desc: "New → Contacted → Qualified → Unqualified → Converted.",
      cardImg: "/assets/images/common/spot-light-card-img-3.png",
    },
    {
      title: "Auto-Assignment Rules",
      desc: "Round-robin, territory, source, or custom logic.",
      cardImg: "/assets/images/common/spot-light-card-img-5.png",
    },
    {
      title: "Lead Activities ",
      desc: "Timeline of calls, emails, notes, tasks, and meetings.",
      cardImg: "/assets/images/common/spot-light-card-img-7.png",
    },
    {
      title: "Lead Comments ",
      desc: "Internal @mentions for team collaboration.",
      cardImg: "/assets/images/common/spot-light-card-img-2.png",
    },
    {
      title: "Duplicate Detection",
      desc: "Identify and merge duplicate records automatically.",
      cardImg: "/assets/images/common/spot-light-card-img-4.png",
    },
    // {
    //   title: "Customization",
    //   desc: "Customize Zoho Books to suit your business with custom templates and fields. Get custom reports, too!",
    //   cardImg: "/assets/images/common/spot-light-card-img-6.png",
    // },
  ];

  return (
    <section
      className="spotlight-section"
      ref={sectionRef}
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="spotlight-container">
        <div className="spotlight-left">
          <div className="spotlight-left-inner" ref={leftInnerRef}>
            <p className="spotlight-subtitle">SpotLight</p>
            <h2 className="spotlight-title">
              Score, Qualify & <br />Prioritise With<br /> Zuno AI
            </h2>
            <p className="spotlight-subtitles">Not every lead deserves equal attention. The Eazy CRM's AI lead scoring engine evaluates each lead based on configurable rules, behavioural signals, and historical conversion data. Reps see a clear score on every lead — so they always know who to call first.</p>
          </div>
        </div>

        <div className="spotlight-right">
          {cardData.map((item, index) => (
            <div className="spotlight-card" key={index}>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
              <img src={item.cardImg} alt={item.title} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
