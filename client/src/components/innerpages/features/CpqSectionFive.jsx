import React from "react";


const cards = [
  {
    title: "Marketing",
    desc: "Result-driven marketing strategies that boost brand visibility, customer engagement, and consistent business growth.",
    image:
      "https://images.unsplash.com/photo-1522205987242-8e22924ab42a",
  },
  {
    title: "Technology",
    desc: "Scalable and secure technology solutions designed to improve performance and support long-term innovation.",
    image:
      "https://images.unsplash.com/photo-1530893609608-32a9af3aa95c",
  },
  {
    title: "Advertising",
    desc: "Creative advertising campaigns crafted to connect with audiences and deliver measurable impact.",
    image:
      "https://images.unsplash.com/photo-1517799094725-e3453440724e",
  },
  {
    title: "Analytics",
    desc: "Actionable insights from data that help optimize decisions and accelerate business success.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  },
];

const CpqSectionFive = () => {
      const defaultSectionContent = {
    titleHighlight: "Our",
  };

  const sectionContent = defaultSectionContent;
  return (
    <section className="cpq-five">
      <div className="cpq-five-header">
                <h2 className="cpq-section-three__title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
          Core <br/>Capabilities
        </h2>
        <p>
          We combine creativity, technology, and strategy to deliver powerful digital experiences that drive engagement, innovation, and measurable business growth.
        </p>
      </div>

      <div className="cpq-five-cards">
        {cards.map((item, index) => (
          <div
            key={index}
            className="cpq-five-card"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            <div className="cpq-five-overlay" />
            <div className="cpq-five-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CpqSectionFive;