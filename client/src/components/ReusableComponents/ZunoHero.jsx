import React, { useEffect, useRef } from "react";
 
 
const ArrowIcon = ({ color = "#fff" }) => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3 8h10M9 4l4 4-4 4"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ZunoHero = ({
  badge = { text: "Introducing Zuno AI", show: true },
  headline = "Meet Zuno AI —",
  subHeadline = "Your {Intelligent} Business Co-Pilot",
  accentWord = "Intelligent",
  body = null,
  primaryCta = { label: "See Zuno in Action", href: "#" },
  ghostCta = { label: "Explore all agents", href: "#" },
  image = null,
  chips = [],
  stats = null,
  showRight = true,
  theme = {},
}) => {
  // ── Refs ────────────────────────────────────────────────────────
  const badgeRef = useRef(null);
  const h1aRef = useRef(null);
  const h1bRef = useRef(null);
  const ruleRef = useRef(null);
  const bodyRef = useRef(null);
  const ctaRef = useRef(null);
  const mascotRef = useRef(null);
  const mimgRef = useRef(null);
  const mglowRef = useRef(null);
  const chip1Ref = useRef(null);
  const chip2Ref = useRef(null);
  const chip3Ref = useRef(null);
  const statsRef = useRef(null);

  // ── GSAP ────────────────────────────────────────────────────────
  useEffect(() => {
    let ctx;
    const init = async () => {
      const { gsap } = await import("gsap");
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        if (badge.show !== false && badgeRef.current)
          tl.to(badgeRef.current, { opacity: 1, y: 0, duration: 0.6 });

        tl.to(h1aRef.current, { opacity: 1, y: 0, duration: 0.65 }, "-=0.3")
          .to(h1bRef.current, { opacity: 1, y: 0, duration: 0.65 }, "-=0.45")
          .to(
            ruleRef.current,
            { width: 52, duration: 0.55, ease: "power2.inOut" },
            "-=0.3",
          )
          .to(bodyRef.current, { opacity: 1, y: 0, duration: 0.65 }, "-=0.4")
          .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4");

        if (showRight && mascotRef.current) {
          tl.to(mascotRef.current, { opacity: 1, duration: 0.1 }, "-=0.8")
            .fromTo(
              mimgRef.current,
              { y: 50, scale: 0.88, opacity: 0 },
              { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: "power3.out" },
              "-=0.7",
            )
            .to(mglowRef.current, { opacity: 1, duration: 0.6 }, "-=0.3");

          // Chip refs animation
          [chip1Ref, chip2Ref, chip3Ref].forEach((ref, i) => {
            if (ref.current)
              tl.to(
                ref.current,
                { opacity: 1, x: 0, duration: 0.45, ease: "back.out(1.4)" },
                `-=0.${28 - i * 8}`,
              );
          });

          if (statsRef.current)
            tl.to(
              statsRef.current,
              { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.4)" },
              "-=0.2",
            );

          // Idle floats
          gsap.to(mimgRef.current, {
            y: -10,
            duration: 3.2,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: 1.2,
          });
          gsap.to(mglowRef.current, {
            scale: 1.15,
            opacity: 0.7,
            duration: 3,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: 1.2,
            transformOrigin: "center",
          });

          [
            { ref: chip1Ref, d: 2.8, delay: 1.5 },
            { ref: chip2Ref, d: 3.4, delay: 2.0 },
            { ref: chip3Ref, d: 3.0, delay: 1.8 },
          ].forEach(({ ref, d, delay }) => {
            if (ref.current)
              gsap.to(ref.current, {
                y: -5,
                duration: d,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
                delay,
              });
          });

          if (statsRef.current)
            gsap.to(statsRef.current, {
              y: -4,
              duration: 3.6,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
              delay: 2.2,
            });
        }
      });
    };
    init();
    return () => ctx?.revert();
  }, [showRight, badge.show]);

  // ── Headline rendering: replace {Word} with <em> ───────────────
  const renderSubHeadline = () => {
    if (!accentWord) return subHeadline;
    const parts = subHeadline.split(`{${accentWord}}`);
    if (parts.length < 2) return subHeadline;
    return (
      <>
        {parts[0]}
        <em>{accentWord}</em>
        {parts[1]}
      </>
    );
  };

  // ── Chip ref map ────────────────────────────────────────────────
  const chipRefs = [chip1Ref, chip2Ref, chip3Ref];

  return (
    <section
      className="zh"
      style={theme.accent ? { "--zh-accent": theme.accent } : {}}
    >
      <div className="zh__grid" />
      <div className="zh__orb" />
      <div className="zh__orb2" />

      <div
        className="zh__inner"
        style={!showRight ? { gridTemplateColumns: "1fr" } : {}}
      >
        {/* ── Left ── */}
        <div className="zh__left">
          {badge.show !== false && (
            <div className="zh__badge" ref={badgeRef}>
              <span
                className="zh__badge-dot"
                style={badge.dotColor ? { background: badge.dotColor } : {}}
              />
              {badge.text}
            </div>
          )}

          <h1 className="zh__h1" ref={h1aRef}>
            {headline}
          </h1>
          <h1 className="zh__h1 zh__h1--sub" ref={h1bRef}>
            {renderSubHeadline()}
          </h1>

          <div className="zh__rule" ref={ruleRef} />

          <div className="zh__body" ref={bodyRef}>
            {body ?? (
              <p>
                Most CRMs store data.{" "}
                <strong>Zuno AI turns that data into decisions.</strong>
              </p>
            )}
          </div>

          <div className="zh__cta" ref={ctaRef}>
            {primaryCta && (
              <a href={primaryCta.href} className="zh__btn-p">
                {primaryCta.label} <ArrowIcon color="#fff" />
              </a>
            )}
            {ghostCta && (
              <a href={ghostCta.href} className="zh__btn-g">
                {ghostCta.label} <ArrowIcon color="currentColor" />
              </a>
            )}
          </div>
        </div>

        {/* ── Right (mascot) ── */}
        {showRight && (
          <div className="zh__right">
            <div className="zh__mascot-wrap" ref={mascotRef}>
              <div className="zh__mascot-glow" ref={mglowRef} />

              {image && (
                <img
                  ref={mimgRef}
                  className="zh__mascot-img"
                  src={image.src}
                  alt={image.alt}
                />
              )}

              {/* Floating chips */}
              {chips.slice(0, 3).map((chip, i) => (
                <div
                  key={i}
                  ref={chipRefs[i]}
                  className="zh__chip"
                  style={{ opacity: 0, transform: "translateX(20px)" }}
                >
                  {chip.icon}
                  <div>
                    <strong>{chip.label}</strong>
                    <span>{chip.sub}</span>
                  </div>
                </div>
              ))}

              {/* Stats badge */}
              {stats && (
                <div
                  ref={statsRef}
                  className="zh__stats"
                  style={{ opacity: 0, transform: "translateY(10px)" }}
                >
                  <strong>{stats.value}</strong>
                  <span>{stats.label}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ZunoHero;
