 import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
 

/* ─── DATA ───────────────────────────────────────────────────────── */
const features = [
  {
    title: "Purchase Orders — Structured & GST-Compliant Procurement",
    desc: "Create detailed purchase orders with item-level breakdowns, tax calculations, delivery timelines, and payment terms — ensuring every order is accurate and standardised. Built-in approval workflows verify each purchase before execution, helping control spend, reduce errors, and maintain full visibility over vendor commitments.",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
    bullets: [
      "Item-level PO creation with quantities, pricing, and specifications",
      "Automatic tax and pricing calculations for financial accuracy",
      "Defined delivery timelines to align vendor expectations",
      "Multi-level approval workflows for control and compliance",
      "Structured POs for clear and professional vendor communication",
      "Real-time order status tracking and visibility",
    ],
  },
  
];

/* ─── HOOK ───────────────────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ─── HERO PARTICLES ─────────────────────────────────────────────── */
function HeroParticles() {
  return (
    <div className="email-campaign-seven-hero-particles" aria-hidden="true">
      {[...Array(20)].map((_, i) => (
        <div key={i} className={`email-campaign-seven-particle email-campaign-seven-p-${i}`} />
      ))}
    </div>
  );
}

/* ─── PREMIUM ROW ────────────────────────────────────────────────── */
function PremiumRow({ item, index }) {
  const isReverse = index % 2 !== 0;
  const [ref, visible] = useInView();
  const rowRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const smoothY = useSpring(imgY, { stiffness: 50, damping: 18 });

  return (
    <div
      ref={(el) => {
        ref.current = el;
        rowRef.current = el;
      }}
      className={`email-campaign-seven-premium-row${isReverse ? " email-campaign-seven-reverse" : ""}`}
    >
      {/* Image */}
      <motion.div
        className="email-campaign-seven-premium-image"
        initial={{ opacity: 0, x: isReverse ? 50 : -50 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="email-campaign-seven-image-frame">
          <motion.img src={item.img} alt={item.title} style={{ y: smoothY }} />
          <div className="email-campaign-seven-image-shimmer" />
        </div>
        {/* <div className={`email-campaign-seven-image-tag email-campaign-seven-tag-${index % 4}`}>
          <span className="email-campaign-seven-tag-dot" />
          Active
        </div> */}
      </motion.div>

      {/* Content */}
      <motion.div
        className="email-campaign-seven-premium-content"
        initial={{ opacity: 0, x: isReverse ? -50 : 50 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* <div className="email-campaign-seven-content-index">
          {String(index + 1).padStart(2, "0")}
        </div> */}
        <h3>{item.title}</h3>
        <p>{item.desc}</p>

        {/* Bullet points */}
        {item.bullets && (
          <ul className="email-campaign-seven-feature-bullets">
            {item.bullets.map((b, i) => (
              <li key={i} className="email-campaign-seven-bullet-item">
                <span className="email-campaign-seven-bullet-icon">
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

        <motion.button
          className="email-campaign-seven-learn-btn"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.97 }}
        >
          Learn More <span className="email-campaign-seven-btn-arrow">→</span>
        </motion.button>
      </motion.div>
    </div>
  );
}

/* ─── ROOT ───────────────────────────────────────────────────────── */
export default function EmailCampaignSeven() {
  const heroRef = useRef(null);
  const sectionRef = useRef(null);

  /* Parallax for hero content */
  const { scrollYProgress: heroScroll } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.5], [1, 0]);
  const smoothHeroY = useSpring(heroY, { stiffness: 60, damping: 22 });

  /* Parallax bg grid */
  const gridY = useTransform(heroScroll, [0, 1], ["0%", "18%"]);
  const smoothGridY = useSpring(gridY, { stiffness: 40, damping: 18 });

  return (
    <>
       
 
      {/* ══ PREMIUM SECTION ════════════════════════════════════════ */}
      <section className="email-campaign-seven-premium-section">
        <div className="email-campaign-seven-premium-bg" />

        <div className="email-campaign-seven-container">
          <motion.div
            className="email-campaign-seven-section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            {/* <div className="email-campaign-seven-section-badge">
              <span className="email-campaign-seven-badge-dot" />
              Module Overview
            </div> */}
            {/* <h2>Purchase Management</h2>
            <p>
              Everything your team needs to control, track, and optimise
              procurement.
            </p> */}
          </motion.div>

          <div className="email-campaign-seven-rows">
            {features.map((item, index) => (
              <PremiumRow key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

       
    </>
  );
}