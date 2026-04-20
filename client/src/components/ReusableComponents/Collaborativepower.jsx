 import React from "react";

function InvoiceRow({ item, index, layout, ctaLabel, capabilitiesHeading }) {
  const imgLeft =
    layout === "all-left"  ? true
  : layout === "all-right" ? false
  : index % 2 === 0;

  const imageCol = (
    <div className="cp-col cp-col-img">
      <div className="cp-img-wrap">
        <img src={item.imgSrc} alt={item.title} className="cp-img" />
      </div>
    </div>
  );

  const contentCol = (
    <div className="cp-col cp-col-content">
      <span className="cp-tag">{item.tag}</span>
      <h2 className="cp-row-title">{item.title}</h2>
      <p className="cp-row-desc">{item.description}</p>
      {item.extendedDesc && <p className="cp-row-desc">{item.extendedDesc}</p>}

      <div className="cp-capabilities">
        <p className="cp-cap-heading">{capabilitiesHeading}</p>
        <div className="cp-cap-list">
          {item.capabilities.map((cap) => (
            <div key={cap.number} className="cp-cap-item">
              <span className="cp-cap-number">{cap.number}</span>
              <div className="cp-cap-body">
                <p className="cp-cap-title">{cap.title}</p>
                <p className="cp-cap-detail">{cap.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="cp-btn">
        {ctaLabel} <span className="cp-btn-arrow">→</span>
      </button>
    </div>
  );

  const divider = (
    <div className="cp-divider">
      <div className="cp-div-line cp-div-line--top" />
      <div className="cp-div-gem" />
      <div className="cp-div-line cp-div-line--bot" />
    </div>
  );

  return (
    <div className={`cp-row ${imgLeft ? "cp-row--img-left" : "cp-row--img-right"}`}>
      {imgLeft ? (
        <>{imageCol}{divider}{contentCol}</>
      ) : (
        <>{contentCol}{divider}{imageCol}</>
      )}
    </div>
  );
}

export default function CollaborativePower({
  sections,
  ctaLabel,
  capabilitiesHeading,
  layout = "alternate",
}) {
  return (
    <section className="cp-section">
      <div className="cp-body">
        {sections.map((item, i) => (
          <React.Fragment key={item.id}>
            <InvoiceRow
              item={item}
              index={i}
              layout={layout}
              ctaLabel={ctaLabel}
              capabilitiesHeading={capabilitiesHeading}
            />
            {i < sections.length - 1 && <div className="cp-sep" />}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}