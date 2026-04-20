import React from "react";
import Image1 from "/assets/images/common/professionalism-main-img.avif";

export default function Professionalism() {
  const defaultSectionContent = {
    titleHighlight: "We",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="professionalism-section">
      <div className="professionalism-container">
        <div className="professionalism-first-column">
          <div className="professionalism-image">
            <img
              src={Image1}
              alt="Professionalism"
              className="professionalism-column-img"
            />
          </div>
        </div>
        <div className="professionalism-second-column">
          <div className="professionalism-content-wrapper">
            <h2 className="professionalism-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              value integrity and professionalism
            </h2>
            <p>
              With Kloomix, you can create landing pages that convert more
              visitors than any other website. You can easily create a page
              using a variety of unique blocks.
            </p>
          </div>
          <div className="professionalism-group-card">
            <div className="professionalism-card">
              <div className="professionalism-card-group">
                <h4>Creative Solutions</h4>
                <p>
                  We created this template to help support your ongoing business
                </p>
              </div>
              <span className="professionalism-card-link">
                Explore more{" "}
                <i className="icon icon-narrow unicon-arrow-right fw-bold" />
              </span>
            </div>

            <div className="professionalism-card">
              <div className="professionalism-card-group">
                <h4>Trusted Process</h4>
                <p>
                  We created this template to help support your ongoing business
                </p>
              </div>
              <span className="professionalism-card-link">
                Explore more{" "}
                <i className="icon icon-narrow unicon-arrow-right fw-bold" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
