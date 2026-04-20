 import React from "react";
 
/* ─────────────────────────────────────────
   GlobalFeatureSections

   PROPS:
   ──────
   items       → array (required)
                 Each item: { mini, icon, title, desc }

   layout      → "alternate" (default) | "all-left" | "all-right"
                 Controls which side the visual/icon appears

   bgText      → string  — watermark text behind content (default: "The Eazy CRM")
   showBgText  → bool    — show/hide watermark (default: true)
   ───────────────────────────────────────── */

const ContractManagementSection2= ({
  items = [],
  layout = "alternate",
  bgText = "The Eazy CRM",
  showBgText = true,
}) => {
  const isReverse = (idx) => {
    if (layout === "all-left")  return false;
    if (layout === "all-right") return true;
    return idx % 2 !== 0;
  };

  return (
    <>
      {items.map((item, idx) => (
        <section className="contract-management-section1__section" key={idx}>
          <div className="contract-management-section1__container">
            <div
              className={`contract-management-section1__grid${
                isReverse(idx) ? " contract-management-section1__grid--reverse" : ""
              }`}
            >

              {/* ── Content side ── */}
              <div className="contract-management-section1__content">
                {item.mini && (
                  <div className="contract-management-section1__mini">{item.mini}</div>
                )}
                <h2 className="contract-management-section1__title">{item.title}</h2>
                <p className="contract-management-section1__desc">{item.desc}</p>
                {showBgText && bgText && (
                  <span className="contract-management-section1__bg-text">{bgText}</span>
                )}
              </div>

              {/* ── Visual / icon card side ── */}
              <div className="contract-management-section1__visual">
                <div className="contract-management-section1__visual-inner">
                  {item.icon && (
                    <div className="contract-management-section1__visual-icon">{item.icon}</div>
                  )}
                  {item.mini && (
                    <div className="contract-management-section1__visual-label">{item.mini}</div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default ContractManagementSection2;