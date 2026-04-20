import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  PackageCheck, FileCheck, GitCompareArrows,
  SearchCheck, RotateCcw, FileMinus, Boxes,
} from "lucide-react";


const features = [
  {
    id: "01", title: "Goods Receipt & Three-Way Matching",
    subtitle: "Accuracy Before Payment",
    desc: [
      "Procurement doesn't end with a purchase order — it ends with verified delivery and accurate payment. The Eazy CRM ensures every item is tracked and validated before processing.",
      "With automated GRN and three-way matching, you eliminate discrepancies, prevent overpayments, and maintain full procurement control.",
    ],
    icon: PackageCheck,
    tags: ["GRN Tracking", "PO Validation", "Invoice Control"],
    accent: "#1338be", light: "#e8eeff",
  },
  {
    id: "02", title: "Goods Receipt Note (GRN)", subtitle: "Verify Every Delivery",
    desc: [
      "Record every incoming shipment with a detailed GRN linked directly to purchase orders.",
      "Capture quantities, batch details, and partial deliveries for accurate inventory tracking.",
    ],
    icon: FileCheck,
    tags: ["Delivery Logs", "Batch Tracking"],
    accent: "#2563eb", light: "#dbeafe",
  },
  {
    id: "03", title: "Three-Way Matching", subtitle: "Eliminate Errors",
    desc: [
      "Automatically match PO, GRN, and vendor invoices before approving payments.",
      "Discrepancies are flagged instantly, preventing financial errors.",
    ],
    icon: GitCompareArrows,
    tags: ["PO vs GRN", "Invoice Matching"],
    accent: "#1d4ed8", light: "#e0e7ff",
  },
  {
    id: "04", title: "Quality Inspection", subtitle: "Approved Stock Only",
    desc: [
      "Add inspection checks for every received batch.",
      "Ensure only approved goods enter inventory.",
    ],
    icon: SearchCheck,
    tags: ["Inspection", "Quality Control"],
    accent: "#0284c7", light: "#e0f2fe",
  },
  {
    id: "05", title: "Purchase Returns", subtitle: "Handle Returns Seamlessly",
    desc: [
      "Return damaged or incorrect goods easily.",
      "Maintain full traceability with linked records.",
    ],
    icon: RotateCcw,
    tags: ["Returns", "Traceability"],
    accent: "#1338be", light: "#e8eeff",
  },
  {
    id: "06", title: "Vendor Debit Notes", subtitle: "Precise Adjustments",
    desc: [
      "Generate debit notes automatically for discrepancies.",
      "Ensure accurate vendor balances and accounting.",
    ],
    icon: FileMinus,
    tags: ["Adjustments", "Vendor Balances"],
    accent: "#2563eb", light: "#dbeafe",
  },
  {
    id: "07", title: "Stock Auto-Update", subtitle: "Real-Time Sync",
    desc: [
      "Inventory updates automatically after GRN approval.",
      "Eliminate manual errors and keep stock accurate.",
    ],
    icon: Boxes,
    tags: ["Live Stock", "Auto Sync"],
    accent: "#1d4ed8", light: "#e0e7ff",
  },
];

function useInView(threshold = 0.18) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function AnimatedLine({ wrapperRef }) {
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start 85%", "end 20%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 55, damping: 18 });

  return (
    <div className="twm-line-track">
      <motion.div className="twm-line-fill" style={{ scaleY, transformOrigin: "top" }} />
      {[
        { dur: 3.5, delay: 0, h: 60, color: "#60a5fa" },
        { dur: 4.5, delay: 1.5, h: 40, color: "#2563eb" },
        { dur: 5.5, delay: 3, h: 50, color: "#a5b4fc" },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="twm-line-packet"
          animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "linear" }}
          style={{ height: p.h, background: `linear-gradient(to bottom, transparent, ${p.color}, transparent)` }}
        />
      ))}
    </div>
  );
}

function CardBody({ f, inView, isLeft }) {
  const [hovered, setHovered] = useState(false);
  const Icon = f.icon;

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, x: isLeft ? -65 : 65, y: 14 }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="twm-card-wrapper"
    >
      <motion.div
        className="twm-card"
        animate={hovered ? {
          y: -8,
          boxShadow: `0 24px 60px rgba(19,56,190,0.16), 0 0 0 1.5px ${f.accent}66`,
        } : {
          y: 0,
          boxShadow: "0 6px 28px rgba(19,56,190,0.08), 0 0 0 1px rgba(19,56,190,0.08)",
        }}
        transition={{ type: "spring", stiffness: 130, damping: 16 }}
      >
        <div
          className="twm-card-blob"
          style={{
            [isLeft ? "right" : "left"]: -30,
            background: `radial-gradient(circle, ${f.light} 0%, transparent 70%)`,
          }}
        />

        <motion.div
          className="twm-card-bar"
          animate={{ scaleX: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            background: `linear-gradient(90deg, ${f.accent}, #60a5fa)`,
            transformOrigin: isLeft ? "left" : "right",
          }}
        />

        <div className="twm-card-head">
          <motion.div
            className="twm-card-icon"
            whileHover={{ rotate: 8, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 200 }}
            style={{
              background: `linear-gradient(135deg, ${f.light}, ${f.accent}22)`,
              border: `1.5px solid ${f.accent}33`,
            }}
          >
            <Icon size={20} color={f.accent} />
          </motion.div>
          <div className="twm-card-subtitle" style={{ color: f.accent }}>{f.subtitle}</div>
          <span className="twm-card-id" style={{ color: f.light }}>{f.id}</span>
        </div>

        <h3 className="twm-card-title">{f.title}</h3>

        <div className="twm-card-desc">
          {f.desc.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.13, duration: 0.5 }}
            >
              {para}
            </motion.p>
          ))}
        </div>

        <div className="twm-card-tags">
          {f.tags.map((tag, ti) => (
            <motion.span
              key={tag}
              className="twm-tag"
              initial={{ opacity: 0, scale: 0.78 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.48 + ti * 0.07, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.06, background: f.accent, color: "#fff" }}
              style={{
                background: f.light,
                border: `1px solid ${f.accent}33`,
                color: f.accent,
              }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function StepCard({ f, index }) {
  const isLeft = index % 2 === 0;
  const [ref, inView] = useInView(0.15);

  return (
    <div ref={ref} className="twm-step-row">
      <div className="twm-slot twm-slot-left">
        {isLeft && <CardBody f={f} inView={inView} isLeft={true} />}
      </div>

      <div className="twm-dot-col">
        <motion.div
          className="twm-dot"
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ type: "spring", stiffness: 250, delay: 0.05 }}
          style={{
            background: `linear-gradient(135deg, ${f.accent}, #60a5fa)`,
            boxShadow: `0 0 0 5px ${f.light}, 0 0 18px ${f.accent}55`,
          }}
        >
          <motion.div
            className="twm-dot-pulse"
            animate={{ scale: [1, 2.5, 1], opacity: [0.5, 0, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeOut" }}
            style={{ background: f.accent }}
          />
        </motion.div>
      </div>

      <div className="twm-slot twm-slot-right">
        {!isLeft && <CardBody f={f} inView={inView} isLeft={false} />}
      </div>
    </div>
  );
}

export default function ThreeWayMatching() {
  const wrapperRef = useRef(null);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const blob1Y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const smoothBlob1 = useSpring(blob1Y, { stiffness: 40, damping: 18 });
  const smoothBlob2 = useSpring(blob2Y, { stiffness: 40, damping: 18 });
  const ref = useRef(null);


  const y1 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <>
    <section className="twm-root" ref={sectionRef}>
      <div className="twm-bg-grid" />
      <motion.div className="twm-bg-blob twm-bg-blob-1" style={{ y: smoothBlob1 }} />
      <motion.div className="twm-bg-blob twm-bg-blob-2" style={{ y: smoothBlob2 }} />
      <div className="twm-bg-blob twm-bg-blob-3" />

      <motion.div
        className="twm-header"
        initial={{ opacity: 0, y: 44 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="twm-header-badge"
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <motion.div
            className="twm-badge-dot"
            animate={{ opacity: [1, 0.25, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
          />
          Procurement Intelligence
        </motion.div>

        <h1 className="twm-title">
          Goods Receipt &{" "}
          <span className="twm-title-gradient">Three-Way Matching</span>
        </h1>

        <p className="twm-subtitle">
          Procurement doesn't end with a purchase order — it ends with verified delivery
          and accurate payment. Every item is tracked and validated before processing.
        </p>

        <motion.div
          className="twm-stats"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.45 }}
        >
          {[["99.8%", "Match Accuracy"], ["< 1s", "Discrepancy Alerts"], ["7", "Core Modules"]].map(([val, lbl]) => (
            <div key={lbl} className="twm-stat">
              <div className="twm-stat-val">{val}</div>
              <div className="twm-stat-lbl">{lbl}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <div ref={wrapperRef} className="twm-timeline">
        <AnimatedLine wrapperRef={wrapperRef} />
        {features.map((f, i) => (
          <StepCard key={f.id} f={f} index={i} />
        ))}
      </div>
    </section>

    <section ref={ref} className="build-section">
      <div className="build-container">
        
        {/* LEFT */}
        <motion.div
          className="build-left"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="build-sub">
            <img src="https://wpriverthemes.com/nexux/wp-content/themes/nexux/icons/sub-title-left.svg" />
            <span>Build for you</span>
            <img src="https://wpriverthemes.com/nexux/wp-content/themes/nexux/icons/sub-title-right.svg" />
          </div>

          <h1>
            What we’ve <br /> Built for you
          </h1>

          <p>
            Harnessing the power of artificial intelligence to revolutionise
            industries and enhance human experiences.
          </p>

          <button className="build-btn">Explore More →</button>
        </motion.div>

        {/* RIGHT */}
        <div className="build-right">
          <motion.img
            style={{ y: y1 }}
            src="https://wpriverthemes.com/nexux/wp-content/uploads/2024/12/card-1.png"
            className="card card1"
          />
          <motion.img
            style={{ y: y2 }}
            src="https://wpriverthemes.com/nexux/wp-content/uploads/2024/12/card-2.png"
            className="card card2"
          />
          <motion.img
            style={{ y: y3 }}
            src="https://wpriverthemes.com/nexux/wp-content/uploads/2024/12/card-3.png"
            className="card card3"
          />
        </div>
      </div>

      <div className="glow glow1" />
      <div className="glow glow2" />
    </section>
    </>
  );
}