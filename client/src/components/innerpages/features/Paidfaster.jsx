import { useState } from "react";
import { ArrowRight, TrendingUp } from "lucide-react";

const MAX_VISIBLE = 4;

function ImageSide({ item, imgSrc, showBadge }) {
  return (
    <div className="pf-img-side">
      <div className="pf-img-frame">
        <img src={imgSrc} alt={item.title} className="pf-img" />
      </div>
      {showBadge && (
        <div className="pf-float-badge">
          <span className="pf-float-pulse" />
          <div>
            <div className="pf-float-text">{item.floatLabel}</div>
            <div className="pf-float-sub">{item.floatSub}</div>
          </div>
        </div>
      )}
    </div>
  );
}

function ContentSide({ item, ctaLabel }) {
  const needsScroll = item.feats.length > MAX_VISIBLE;
  const label = ctaLabel || item.ctaLabel || `Explore ${item.badge}`;

  return (
    <div className="pf-content-side">
      <div className="pf-content-header">
        <span className="pf-badge-pill">
          <span className="pf-badge-dot" />
          {item.badge}
        </span>
        <h2 className="pf-card-title">{item.title}</h2>
        <p className="pf-desc">{item.desc}</p>
      </div>

      <div className="pf-divider-row">
        <div className="pf-divider-line" />
        <span className="pf-divider-label">What's included</span>
        <div className="pf-divider-line" />
      </div>

      <div
        className={`pf-feats-wrap${needsScroll ? " pf-feats-wrap--scroll" : ""}`}
      >
        <ul className="pf-feats">
          {item.feats.map((f) => (
            <li key={f} className="pf-feat">
              <span className="pf-feat-text">{f}</span>
            </li>
          ))}
        </ul>
        {needsScroll && <div className="pf-feats-fade" />}
      </div>

      <a href="#" className="pf-cta">
        <span className="pf-cta-text">{label}</span>
        <ArrowRight size={20} className="pf-cta-icon" />
      </a>
    </div>
  );
}

export default function PaidFaster({
  eyebrow,
  headline,
  sub,
  features,
  featureImages,
  ctaLabel,
  panelLayout = "image-left", // "image-left" | "image-right" | "image-only" | "content-only"
  showHeader = true, // false → hides eyebrow + headline + sub
  showTabs = true, // false → hides tab strip (shows first feature only)
  showBadge = true, // false → hides floating badge on image
  defaultTab = 0, // which tab is active on load
}) {
  const [active, setActive] = useState(defaultTab);
  const item = features[active];
  const imgSrc = featureImages[active];

  const showImg = panelLayout !== "content-only";
  const showContent = panelLayout !== "image-only";
  const isReversed = panelLayout === "image-right";

  return (
    <div className="pf-page">
      <div className="pf-container">
        {showHeader && (
          <>
            <p className="pf-eyebrow">
              <TrendingUp size={13} />
              {eyebrow}
            </p>
            <h1 className="pf-headline">{headline}</h1>
            <p className="pf-sub">{sub}</p>
          </>
        )}

        {showTabs && (
          <div className="pf-tabs">
            {features.map((f, i) => (
              <button
                key={f.badge}
                className={`pf-tab${active === i ? " active" : ""}`}
                onClick={() => setActive(i)}
              >
                {f.badge}
              </button>
            ))}
          </div>
        )}

        <div
          className="pf-panel"
          key={active}
          style={isReversed ? { direction: "rtl" } : undefined}
        >
          {showImg && (
            <div style={isReversed ? { direction: "ltr" } : undefined}>
              <ImageSide item={item} imgSrc={imgSrc} showBadge={showBadge} />
            </div>
          )}
          {showContent && (
            <div style={isReversed ? { direction: "ltr" } : undefined}>
              <ContentSide item={item} ctaLabel={ctaLabel} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
