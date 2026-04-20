 import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
 
function HeroParticles() {
  return (
    <div className="global-headers1-particles" aria-hidden="true">
      {[...Array(20)].map((_, i) => (
        <div key={i} className={`global-headers1-particle global-headers1-p-${i}`} />
      ))}
    </div>
  );
}

export default function PurchaseHero({
  badge          = "Purchase Management",
  titleLine1     = "Streamline Procurement with",
  titleLine2     = "Intelligent Purchase Management",
  subtitle       = "Procurement without visibility is expensive. The Eazy CRM connects your vendors, purchase orders, goods receipts, and payments in one unified flow.",
  stats          = [
    ["100%", "GST Compliant"],
    ["Auto", "3-Way Matching"],
    ["Real-Time", "Inventory Sync"],
  ],
  ctaLabel       = "",
  ctaHref        = "#",
  showBadge      = true,
  showStats      = true,
  showParticles  = true,
  showScrollHint = true,
  showGlows      = true,
  showGrid       = true,
}) {
  const sectionRef = useRef(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const heroY       = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.5], [1, 0]);
  const smoothHeroY = useSpring(heroY, { stiffness: 60, damping: 22 });
  const gridY       = useTransform(heroScroll, [0, 1], ["0%", "18%"]);
  const smoothGridY = useSpring(gridY, { stiffness: 40, damping: 18 });

  return (
    <section className="global-headers1-hero" ref={sectionRef}>

      {showGrid && (
        <motion.div className="global-headers1-grid" style={{ y: smoothGridY }} />
      )}

      {showGlows && (
        <>
          <div className="global-headers1-glow-1" />
          <div className="global-headers1-glow-2" />
          <div className="global-headers1-glow-3" />
        </>
      )}

      {showParticles && <HeroParticles />}

      <motion.div
        className="global-headers1-content"
        style={{ y: smoothHeroY, opacity: heroOpacity }}
      >
        {showBadge && (
          <motion.div
            className="global-headers1-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="global-headers1-badge-dot" />
            {badge}
          </motion.div>
        )}

        <motion.h1
          className="global-headers1-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span className="global-headers1-title-line">{titleLine1}</span>
          <span className="global-headers1-title-line global-headers1-gradient-text">{titleLine2}</span>
        </motion.h1>

        <motion.p
          className="global-headers1-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>

        {showStats && (
          <motion.div
            className="global-headers1-stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {stats.map(([val, lbl]) => (
              <div key={lbl} className="global-headers1-stat-pill">
                <span className="global-headers1-stat-val">{val}</span>
                <span className="global-headers1-stat-lbl">{lbl}</span>
              </div>
            ))}
          </motion.div>
        )}

        {ctaLabel && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <a href={ctaHref} className="global-headers1-learn-btn" style={{ marginTop: 28 }}>
              {ctaLabel} <span className="global-headers1-btn-arrow">→</span>
            </a>
          </motion.div>
        )}
      </motion.div>

      {showScrollHint && (
        <motion.div
          className="global-headers1-scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            className="global-headers1-scroll-wheel"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      )}

    </section>
  );
}