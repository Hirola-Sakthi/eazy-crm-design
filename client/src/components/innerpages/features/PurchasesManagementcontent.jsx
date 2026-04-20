 import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import ThreeWayMatching from "./ThreewayMatching";
import FeaturesGsap from "./FeaturesGsap"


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
  {
    title: "Purchase Requisitions — Controlled Internal Request Flow",
    desc: "Enable teams to raise purchase requests through a structured and approval-driven workflow before converting them into purchase orders. Ensure every request is validated, authorised, and aligned with business needs — preventing unauthorised spending and improving procurement control.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    bullets: [
      "Structured request submission with items, quantities, and purpose",
      "Defined approval stages — submission, review, and authorisation",
      "Controlled PO conversion from approved requisitions only",
      "Prevention of unauthorised purchases at every stage",
      "Demand-driven procurement aligned with business needs",
      "Full approval visibility for complete accountability",
    ],
  },
  {
    title: "Blanket Purchase Orders — Long-Term Vendor Agreements",
    desc: "Establish long-term purchase agreements with vendors using predefined pricing, quantities, and terms. Create release orders as needed against these agreements, reducing repetitive work while improving consistency, cost control, and vendor relationships.",
    img: "https://images.unsplash.com/photo-1581090700227-4c4c6c3e7b7b",
    bullets: [
      "Predefined pricing and terms for consistent procurement",
      "Flexible release orders against a single blanket agreement",
      "Eliminate repetitive PO creation for recurring requirements",
      "Leverage long-term commitments for better vendor negotiations",
      "Streamlined recurring procurement with structured agreements",
      "Track utilisation against committed quantities and values",
    ],
  },
  {
    title: "Vendor Management — Centralised Vendor Intelligence",
    desc: "Maintain complete vendor profiles with contact details, pricing agreements, transaction history, and performance metrics — all in one place. Gain data-driven insights to evaluate suppliers, negotiate better terms, and build stronger, more reliable vendor relationships.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    bullets: [
      "Comprehensive vendor profiles with contact and business info",
      "Pricing agreement tracking for accurate procurement",
      "Complete purchase and payment transaction history per vendor",
      "Performance monitoring — delivery timelines and quality metrics",
      "Cost variation analysis to identify pricing trends over time",
      "Data-driven insights to improve long-term partnerships",
    ],
  },
  {
    title: "Purchase Order Approval — Multi-Level Control",
    desc: "Configure multi-level approval workflows based on purchase value, category, or department to ensure every order is properly authorised before execution. Enforce financial discipline, reduce risk, and maintain accountability across all procurement activities.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
    bullets: [
      "Rule-based approval routing by amount, category, or department",
      "Sequential multi-level authorisation for high-value purchases",
      "Spend control and governance aligned with budgets and policies",
      "Risk reduction before unauthorised purchases are processed",
      "Clear audit trail of who approved each purchase and when",
      "Scalable approval hierarchies across departments and locations",
    ],
  },
  {
    title: "PO Templates — Faster, Standardised Purchasing",
    desc: "Create reusable purchase order templates for frequently procured items or vendors with predefined fields, pricing, and terms. Reduce manual effort, speed up procurement cycles, and ensure every PO follows a consistent, accurate format.",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    bullets: [
      "Reusable PO templates for quick and repeated use",
      "Auto-fill predefined fields, rates, and terms",
      "Generate purchase orders in seconds instead of minutes",
      "Standardised structure and format across every order",
      "Pre-configured templates to minimise manual data entry errors",
      "Improved team productivity with minimal effort required",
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
    <div className="pc-hero-particles" aria-hidden="true">
      {[...Array(20)].map((_, i) => (
        <div key={i} className={`pc-particle pc-p-${i}`} />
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
      className={`pc-premium-row${isReverse ? " pc-reverse" : ""}`}
    >
      {/* Image */}
      <motion.div
        className="pc-premium-image"
        initial={{ opacity: 0, x: isReverse ? 50 : -50 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="pc-image-frame">
          <motion.img src={item.img} alt={item.title} style={{ y: smoothY }} />
          <div className="pc-image-shimmer" />
        </div>
        {/* <div className={`pc-image-tag pc-tag-${index % 4}`}>
          <span className="pc-tag-dot" />
          Active
        </div> */}
      </motion.div>

      {/* Content */}
      <motion.div
        className="pc-premium-content"
        initial={{ opacity: 0, x: isReverse ? -50 : 50 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* <div className="pc-content-index">
          {String(index + 1).padStart(2, "0")}
        </div> */}
        <h3>{item.title}</h3>
        <p>{item.desc}</p>

        {/* Bullet points */}
        {item.bullets && (
          <ul className="pc-feature-bullets">
            {item.bullets.map((b, i) => (
              <li key={i} className="pc-bullet-item">
                <span className="pc-bullet-icon">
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
          className="pc-learn-btn"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.97 }}
        >
          Learn More <span className="pc-btn-arrow">→</span>
        </motion.button>
      </motion.div>
    </div>
  );
}

/* ─── ROOT ───────────────────────────────────────────────────────── */
export default function Purchasecontent() {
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
      {/* ══ HERO ═══════════════════════════════════════════════════ */}
      <section className="pc-hero" ref={sectionRef}>
        {/* Animated background grid */}
        <motion.div className="pc-hero-grid" style={{ y: smoothGridY }} />

        {/* Glow orbs */}
        <div className="pc-hero-glow-1" />
        <div className="pc-hero-glow-2" />
        <div className="pc-hero-glow-3" />

        <HeroParticles />

        {/* Hero content with parallax */}
        <motion.div
          className="pc-hero-content"
          ref={heroRef}
          style={{ y: smoothHeroY, opacity: heroOpacity }}
        >
          <motion.div
            className="pc-hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="pc-badge-dot" />
            Purchase Management
          </motion.div>

          <motion.h1
            className="pc-hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="pc-title-line">Streamline Procurement with</span>
            <span className="pc-title-line pc-gradient-text">
              Intelligent Purchase Management
            </span>
          </motion.h1>

          <motion.p
            className="pc-hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            Procurement without visibility is expensive. The Eazy CRM's purchase
            management module connects your vendors, purchase orders, goods
            receipts, and payments in one unified flow — reducing procurement
            cycle times, eliminating three-way matching errors, and giving
            finance real-time visibility into every liability.
          </motion.p>

          {/* Stat pills */}
          <motion.div
            className="pc-hero-stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {[
              ["100%", "GST Compliant"],
              ["Auto", "3-Way Matching"],
              ["Real-Time", "Inventory Sync"],
            ].map(([val, lbl]) => (
              <div key={lbl} className="pc-stat-pill">
                <span className="pc-stat-val">{val}</span>
                <span className="pc-stat-lbl">{lbl}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="pc-scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            className="pc-scroll-wheel"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </section>

      {/* ══ PREMIUM SECTION ════════════════════════════════════════ */}
      <section className="pc-premium-section">
        <div className="pc-premium-bg" />

        <div className="pc-container">
          <motion.div
            className="pc-section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <div className="pc-section-badge">
              <span className="pc-badge-dot" />
              Module Overview
            </div>
            <h2>Purchase Management</h2>
            <p>
              Everything your team needs to control, track, and optimise
              procurement.
            </p>
          </motion.div>

          <div className="pc-rows">
            {features.map((item, index) => (
              <PremiumRow key={index} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

       
    </>
  );
}