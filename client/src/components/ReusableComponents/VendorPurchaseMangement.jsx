 import { ArrowRight } from "lucide-react";

const PLACEHOLDER = "https://placehold.co/600x400/e8ecf8/1338be?text=Image";

/**
 * AlternatingFeatures — reusable alternating image + content section
 *
 * Props:
 * ┌─────────────────┬──────────────────────────────────────────┐
 * │ features        │ array of feature objects  (required)     │
 * ├─────────────────┼──────────────────────────────────────────┤
 * │ showHeader      │ boolean  — show/hide hero block          │
 * │                 │ default: false                           │
 * ├─────────────────┼──────────────────────────────────────────┤
 * │ eyebrow         │ small uppercase label above title        │
 * ├─────────────────┼──────────────────────────────────────────┤
 * │ title           │ main heading                             │
 * ├─────────────────┼──────────────────────────────────────────┤
 * │ subtitle        │ paragraph below heading                  │
 * ├─────────────────┼──────────────────────────────────────────┤
 * │ showPoints      │ boolean  — show/hide bullet points       │
 * │                 │ default: true                            │
 * ├─────────────────┼──────────────────────────────────────────┤
 * │ showTag         │ boolean  — show/hide tag pill            │
 * │                 │ default: true                            │
 * ├─────────────────┼──────────────────────────────────────────┤
 * │ showIcon        │ boolean  — show/hide icon badge on image │
 * │                 │ default: true                            │
 * ├─────────────────┼──────────────────────────────────────────┤
 * │ showDescription │ boolean  — show/hide description para    │
 * │                 │ default: true                            │
 * ├─────────────────┼──────────────────────────────────────────┤
 * │ alternating     │ boolean  — alternate image left/right    │
 * │                 │ default: true                            │
 * ├─────────────────┼──────────────────────────────────────────┤
 * │ imagePosition   │ "left" | "right" when alternating=false  │
 * │                 │ default: "left"                          │
 * └─────────────────┴──────────────────────────────────────────┘
 *
 * Feature object shape:
 * {
 *   icon: LucideIcon,    // any lucide-react icon component
 *   tag: string,         // pill label
 *   image: string,       // image path or URL
 *   headline: string,    // card title
 *   description: string, // paragraph
 *   points: string[],    // bullet list
 * }
 */
export default function VendorPurchaseManagement({
  features        = [],
  showHeader      = false,
  eyebrow         = "",
  title           = "",
  subtitle        = "",
  showPoints      = true,
  showTag         = true,
  showIcon        = true,
  showDescription = true,
  alternating     = true,
  imagePosition   = "left",
}) {
  return (
    <section className="vb-section">

      {/* ── Optional Header ───────────────────────────── */}
      {showHeader && (
        <div className="vb-hero-wrapper">
          <div className="vb-hero-inner">
            {eyebrow && <span className="vb-eyebrow">{eyebrow}</span>}
            {title    && <h2 className="vb-hero-title">{title}</h2>}
            {subtitle && <p className="vb-hero-desc">{subtitle}</p>}
          </div>
        </div>
      )}

      {/* ── Feature Blocks ───────────────────────────── */}
      <div className="vb-features-wrapper">
        {features.map((feat, idx) => {
          const Icon = feat.icon;
          const isReversed = alternating
            ? idx % 2 !== 0
            : imagePosition === "right";

          return (
            <div
              key={idx}
              className={`vb-feat-block${isReversed ? " vb-feat-block--reversed" : ""}`}
            >
              {/* Image */}
              <div className="vb-feat-visual">
                <div className="vb-feat-img-frame">
                  <img
                    src={feat.image || PLACEHOLDER}
                    alt={feat.tag || feat.headline}
                    className="vb-feat-img"
                    onError={(e) => { e.currentTarget.src = PLACEHOLDER; }}
                  />
                  <div className="vb-feat-gradient-overlay" />
                  {showIcon && Icon && (
                    <div className="vb-feat-icon-badge">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="vb-feat-content">
                {showTag && feat.tag && (
                  <span className="vb-feat-tag">
                    {Icon && <Icon size={13} strokeWidth={2} />}
                    {feat.tag}
                  </span>
                )}

                <h3 className="vb-feat-title">{feat.headline}</h3>

                {showDescription && feat.description && (
                  <p className="vb-feat-desc">{feat.description}</p>
                )}

                {showPoints && feat.points?.length > 0 && (
                  <ul className="vb-feat-list">
                    {feat.points.map((pt, pi) => (
                      <li key={pi} className="vb-feat-list-item">
                        <ArrowRight size={14} className="vb-arrow-icon" strokeWidth={2.5} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}