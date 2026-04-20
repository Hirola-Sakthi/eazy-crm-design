 import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
 
function useInView(threshold = 0.15) {
  const ref = useRef();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function PremiumRow({ item, index, layout, ctaLabel, showBullets, showCta, showShimmer }) {
  const imgLeft =
    item.imgLeft !== undefined ? item.imgLeft
    : layout === "all-left"   ? true
    : layout === "all-right"  ? false
    : index % 2 === 0;

  const [ref, visible] = useInView();
  const rowRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const imgY    = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const smoothY = useSpring(imgY, { stiffness: 50, damping: 18 });

  return (
    <div
      ref={(el) => { ref.current = el; rowRef.current = el; }}
      className={`purchase-feature-row${imgLeft ? "" : " purchase-feature-row-reverse"}`}
    >
      <motion.div
        className="purchase-feature-image"
        initial={{ opacity: 0, x: imgLeft ? -50 : 50 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="purchase-feature-image-frame">
          <motion.img src={item.img} alt={item.title} style={{ y: smoothY }} />
          {showShimmer && <div className="purchase-feature-image-shimmer" />}
        </div>
      </motion.div>

      <motion.div
        className="purchase-feature-content"
        initial={{ opacity: 0, x: imgLeft ? 50 : -50 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <h3>{item.title}</h3>
        <p>{item.desc}</p>

        {showBullets && item.bullets && (
          <ul className="purchase-feature-bullets">
            {item.bullets.map((b, i) => (
              <li key={i} className="purchase-feature-bullet-item">
                <span className="purchase-feature-bullet-icon">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="7" fill="rgba(19,56,190,0.1)" />
                    <path
                      d="M4 7l2 2 4-4"
                      stroke="#1338be"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {b}
              </li>
            ))}
          </ul>
        )}

        {showCta && (
          <motion.button
            className="purchase-feature-learn-btn"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.97 }}
          >
            {ctaLabel} <span className="purchase-feature-btn-arrow">→</span>
          </motion.button>
        )}
      </motion.div>
    </div>
  );
}

export default function PurchaseFeatures({
  features,
  ctaLabel    = "Learn More",
  layout      = "alternate",
  showBullets = true,
  showCta     = true,
  showBgDots  = true,
  showShimmer = true,
}) {
  return (
    <section className="purchase-feature-section">
      {showBgDots && <div className="purchase-feature-bg" />}

      <div className="purchase-feature-container">
        <div className="purchase-feature-rows">
          {features.map((item, index) => (
            <PremiumRow
              key={index}
              item={item}
              index={index}
              layout={layout}
              ctaLabel={ctaLabel}
              showBullets={showBullets}
              showCta={showCta}
              showShimmer={showShimmer}
            />
          ))}
        </div>
      </div>
    </section>
  );
}