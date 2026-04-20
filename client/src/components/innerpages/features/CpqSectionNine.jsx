import React from "react";

const CpqSectionNine = () => {
  const defaultSectionContent = {
    titleHighlight: "SaaS ",
  };
  const sectionContent = defaultSectionContent;

  return (
    <section className="cpq-section-nine">
      <div className="cpq-section-nine__container">
        <div className="cpq-section-nine__offer-row">
          <div className="cpq-section-nine__offer-images">
            <div className="cpq-section-nine__image cpq-section-nine__image-two">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                alt="Team Discussion"
              />
            </div>

            <div className="cpq-section-nine__image cpq-section-nine__image-three">
              <img
                src="https://images.unsplash.com/photo-1590650046871-92c887180603"
                alt="Engineer Site"
              />
            </div>
          </div>

          {/* RIGHT COLUMN – CONTENT */}
          <div className="cpq-section-nine__offer-content">
            <div className="d-flex align-items-center cpq-section-nine__membership-minititle">
              <div className="cstack gap-1 py-1 px-2 border rounded-pill">
                <span className="d-inline-block w-4px h-4px rounded-circle bg-primary dark:bg-secondary" />
                <span className="fs-8 fw-bold text-uppercase text-black">
                  Membership
                </span>
              </div>
            </div>

            <h2>
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              Platform for <br />
              Scalable Business Growth
            </h2>

            <p>
              We build secure, scalable, and high-performance SaaS solutions
              designed to simplify complex workflows and accelerate business
              growth. Our platform helps teams automate processes, manage
              customers, and make smarter decisions from a single dashboard.
            </p>

            <p>
              From startups to enterprises, our SaaS products are engineered for
              reliability, flexibility, and seamless integration with your
              existing tools—so you can focus on scaling without operational
              friction.
            </p>

            <button className="cpq-section-nine__primary-btn">
              Explore the Platform
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CpqSectionNine;