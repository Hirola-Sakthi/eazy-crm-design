import React from "react";

import CardImg1 from "/assets/images/common/encrypted-card-image-1.svg";
import CardImg2 from "/assets/images/common/encrypted-card-image-2.png";
import CardImg3 from "/assets/images/common/encrypted-card-image-1.svg";
import CardImg4 from "/assets/images/common/encrypted-card-image-2.png";
import CardImg5 from "/assets/images/common/encrypted-card-image-1.svg";
import CardImg6 from "/assets/images/common/encrypted-card-image-2.png";


const cards = [
  {
    title: "Fully encrypted",
    desc: "Everything in Fabric is encrypted in transit (SSL) and at rest (AES-256).",
    img: CardImg1,
  },
  {
    title: "Leave sticky notes on the internet",
    desc: "Make lasting notes on any website — for the next time you or a friend visits.",
    img: CardImg2,
  },
  {
    title: "Kanban",
    desc: "Track the progress of your work or projects.",
    img: CardImg3,
  },
  {
    title: "Recap",
    desc: "AI summaries, in your email inbox. A recap of everything you’ve saved.",
    img: CardImg4,
  },
  {
    title: "A powerful writing tool",
    desc: "A full markdown editor with real-time collaborative editing.",
    img: CardImg5,
  },
  {
    title: "Annotate anything",
    desc: "Write notes on top of any file, link, or note.",
    img: CardImg6,
  },
];

export default function Encrypted() {
  const defaultSectionContent = {
    titleHighlight: "All in one place",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="encrypted-section">
      <div className="encrypted-container">
        <h2 className="encrypted-title">
           
 Every Invoice Type India Requires <br/>   <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
         </h2>

        <div className="encrypted-grid">
          {cards.map((card, index) => (
            <div className="encrypted-card" key={index}>
              <div className="encrypted-card-image">
                <img src={card.img} alt={card.title} />
              </div>
              <div className="encrypted-card-content">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
