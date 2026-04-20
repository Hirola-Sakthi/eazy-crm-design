 import React from "react";
import { CheckCircle } from "lucide-react";
 
/* ─────────────────────────────────────────
   ContractManagementSection4

   PROPS:
   ──────
   blocks         → array (required)
                    Each block: { title, items: [string], alt }
                    alt: true  → dark blue background
                    alt: false → white background

   layout         → "2-col" (default) | "1-col" | "3-col"
                    Controls grid column count

   icon           → JSX (default: <CheckCircle />)
                    Custom icon for all list items

   sectionBg      → string (default: "#ffffff")
                    Background color of the outer section

   Example:
   ─────────
   blocks={[
     {
       title: "Why Choose Us",
       items: ["Feature one", "Feature two"],
       alt: false,
     },
     {
       title: "What Makes Us Different",
       items: ["Point one", "Point two"],
       alt: true,
     },
   ]}
   ───────────────────────────────────────── */

const ContractManagementSection4 = ({
  blocks = [],
  layout = "2-col",
  icon = null,
  sectionBg = "#ffffff",
}) => {
  const gridClass = {
    "1-col": "contract-management-section4__blocks-container--1col",
    "2-col": "contract-management-section4__blocks-container--2col",
    "3-col": "contract-management-section4__blocks-container--3col",
  }[layout] || "contract-management-section4__blocks-container--2col";

  const DefaultIcon = (
    <CheckCircle className="contract-management-section4__info-icon" />
  );

  return (
    <section
      className="contract-management-section4__section"
      style={{ background: sectionBg }}
    >
      <div className="contract-management-section4__wrapper">
        <div className={`contract-management-section4__blocks-container ${gridClass}`}>
          {blocks.map((block, idx) => (
            <div
              key={idx}
              className={`contract-management-section4__block${
                block.alt ? " contract-management-section4__block--alt" : ""
              }`}
            >
              <h3 className="contract-management-section4__block-title">
                {block.title}
              </h3>
              <ul className="contract-management-section4__list">
                {block.items.map((item, i) => (
                  <li key={i} className="contract-management-section4__item">
                    <span className="contract-management-section4__icon-wrap">
                      {icon || DefaultIcon}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContractManagementSection4;