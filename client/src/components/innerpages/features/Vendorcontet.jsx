import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  FileText, CreditCard, BookOpen, BarChart3, Clock, ArrowRight,
  Workflow, Cpu, BarChart3 as BarChartIcon, Wrench,
} from "lucide-react";

const features = [
  {
    title: "Vendor Bills",
    desc: "Record vendor invoices directly against purchase orders and GRNs with full GST breakdown, tax components, and line-item validation. Every bill is linked to its source documents for complete traceability.\n\nThis ensures invoice accuracy, simplifies audits, and eliminates the need for duplicate data entry across procurement and accounting systems.",
    usp: "Accurate Invoice Recording",
    icon: FileText,
    color: "#1338be",
  },
  {
    title: "Payment Tracking",
    desc: "Track every payment made to vendors — whether partial or full — along with payment method, date, and reference details. Payments are automatically linked to the corresponding vendor bills.\n\nThis gives your finance team a clear picture of outstanding liabilities, prevents missed or duplicate payments, and ensures better cash flow management.",
    usp: "Full Visibility of Outflows",
    icon: CreditCard,
    color: "#10b981",
  },
  {
    title: "Vendor Ledger",
    desc: "Maintain a complete ledger for each vendor with all credits, debits, invoices, payments, and adjustments recorded in one place. Every transaction updates the ledger automatically.\n\nThis provides a real-time view of vendor balances, helping your team reconcile accounts quickly and maintain transparent vendor relationships.",
    usp: "Real-Time Financial History",
    icon: BookOpen,
    color: "#6366f1",
  },
  {
    title: "Purchase Analytics",
    desc: "Gain insights into total purchase volume, vendor-wise spend, category-wise expenses, and procurement trends over time. Visual dashboards help identify cost patterns and optimisation opportunities.\n\nThis enables smarter decision-making, better budgeting, and stronger negotiation power with vendors based on actual data.",
    usp: "Data-Driven Procurement",
    icon: BarChart3,
    color: "#f59e0b",
  },
  {
    title: "AP Aging Report",
    desc: "Track outstanding vendor payments with detailed aging reports segmented by due dates — current, 1–30 days, 31–60 days, and beyond.\n\nThis helps your finance team prioritise payments, avoid late fees, and maintain strong vendor relationships by ensuring timely settlements.",
    usp: "Stay Ahead of Due Payments",
    icon: Clock,
    color: "#ef4444",
  },
];

const services = [
  { icon: Workflow, title: "Workflow Automation", desc: "Automate repetitive tasks and streamline your operations with intelligent workflows." },
  { icon: Cpu, title: "AI Assistants", desc: "Deploy smart AI assistants to handle customer queries and internal processes efficiently." },
  { icon: BarChartIcon, title: "Sales & Marketing", desc: "Boost your revenue with automated campaigns, lead tracking, and data-driven insights." },
  { icon: Wrench, title: "Custom AI Projects", desc: "We build tailor-made AI solutions to match your business goals and technical needs." },
];

const steps = [
  { time: "WEEK 1", title: "Discovery Audit", desc: "We start with a deep-dive into your current systems, challenges, and KPIs. Outcome: clarity on what matters most." },
  { time: "WEEK 1–2", title: "Planning Brief", desc: "We design a tailored framework and roadmap. Outcome: a measurable plan aligned with your goals." },
  { time: "WEEK 3", title: "Execution Track", desc: "Modular delivery cycles with milestones and check-ins. Outcome: visible progress at every stage." },
  { time: "WEEK 4", title: "Performance Review", desc: "We measure results, track KPIs, and adapt strategies. Outcome: impact you can quantify." },
];

function useInView(threshold = 0.2) {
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

function FeatureCard({ f, i }) {
  const [hovered, setHovered] = useState(false);
  const Icon = f.icon;
  return (
    <motion.div
      className="fc-feature-card"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ "--card-color": f.color }}
    >
      <motion.div
        className="fc-card-accent"
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: f.color }}
      />

      <div className="fc-card-top">
        <div className="fc-card-icon" style={{ color: f.color, background: `${f.color}14` }}>
          <Icon size={24} />
        </div>
        <span className="fc-card-usp" style={{ color: f.color }}>{f.usp}</span>
      </div>

      <h3 className="fc-card-title">{f.title}</h3>
      <p className="fc-card-desc">{f.desc}</p>

      <div className="fc-card-footer">
        <span className="fc-card-link" style={{ color: hovered ? f.color : undefined }}>View Details</span>
        <ArrowRight size={14} className="fc-card-arrow" style={{ color: hovered ? f.color : undefined, transform: hovered ? "translateX(5px)" : "none", transition: "transform 0.2s" }} />
      </div>

      <div className="fc-card-glow" style={{ background: `radial-gradient(circle at top right, ${f.color}1e, transparent 70%)`, opacity: hovered ? 1 : 0 }} />
    </motion.div>
  );
}

function Step({ step, i }) {
  const [ref, visible] = useInView();
  return (
    <motion.div
      ref={ref}
      className="fc-process-step"
      initial={{ opacity: 0, y: 36 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.1 }}
    >
      <div className="fc-step-left">
        <span className="fc-step-time">{step.time}</span>
        <h4>{step.title}</h4>
      </div>
      <div className="fc-step-right"><p>{step.desc}</p></div>
    </motion.div>
  );
}

export default function FinancialCards() {
  const processRef = useRef(null);
  const ctaRef = useRef(null);
  const [headerRef, headerVisible] = useInView(0.1);

  const { scrollYProgress: processScroll } = useScroll({ target: processRef, offset: ["start end", "end start"] });
  const imgY = useTransform(processScroll, [0, 1], ["-8%", "8%"]);
  const smoothImgY = useSpring(imgY, { stiffness: 60, damping: 20 });

  const { scrollYProgress: ctaScroll } = useScroll({ target: ctaRef, offset: ["start end", "end start"] });
  const glowY = useTransform(ctaScroll, [0, 1], ["-30%", "30%"]);

  return (
    <>
      {/* ── FINANCIAL SUITE ── */}
      <section className="fc-wrapper">
        <div className="fc-grid-pattern" />
        <div className="fc-orbs">
          {[...Array(5)].map((_, i) => <div key={i} className={`fc-orb fc-orb-${i + 1}`} />)}
        </div>

        <div className="fc-container">
          <div className="fc-header" ref={headerRef}>
            <motion.div
              className="fc-badge"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={headerVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5 }}
            >
              <span className="fc-badge-dot" /> Financial Suite
            </motion.div>

            <motion.h2
              className="fc-main-title"
              initial={{ opacity: 0, y: 20 }}
              animate={headerVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Vendor Bills, Payments &{" "}
              <span className="fc-gradient-text">Ledgers</span>
            </motion.h2>

            <motion.p
              className="fc-main-desc"
              initial={{ opacity: 0, y: 20 }}
              animate={headerVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Procurement doesn't end with receiving goods — it ends when every invoice is
              verified, every payment is tracked, and every vendor account is reconciled.
              The Eazy CRM connects your purchase orders, GRNs, vendor bills, and payments
              into one unified financial system.
            </motion.p>
          </div>

          <div className="fc-grid">
            {features.map((f, i) => <FeatureCard key={i} f={f} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── PROCESS SECTION ── */}
      <section className="fc-process-section" ref={processRef}>
        <div className="fc-process-bg-dots" />

        <motion.div
          className="fc-process-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2>We help expert-led teams structure their communication around what actually
            needs to be said — clearly, calmly, and with intent.</h2>
        </motion.div>

        <div className="fc-process-grid">
          <motion.div
            className="fc-process-image-wrap"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
          >
            <div className="fc-process-image-inner">
              <motion.img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80"
                alt="team"
                style={{ y: smoothImgY }}
              />
              <div className="fc-image-overlay" />
            </div>
            <div className="fc-image-badge"><span>4-Week Delivery</span></div>
          </motion.div>

          <div className="fc-process-steps">
            {steps.map((step, i) => <Step key={i} step={step} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="fc-cta-section" ref={ctaRef}>
        <motion.div className="fc-cta-glow" style={{ y: glowY }} />
        <div className="fc-cta-grid-lines" />

        <motion.div
          className="fc-cta-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
        >
          <motion.div
            className="fc-cta-badge"
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <span className="fc-cta-badge-dot" /> Get Started Today
          </motion.div>

          <h2>Take Control of <span className="fc-cta-highlight">Every Rupee</span> You Spend</h2>
          <p>The Eazy CRM gives your procurement team end-to-end visibility and control across purchases, vendors, and payments.</p>

          <div className="fc-cta-buttons">
            <motion.button className="fc-btn-primary" whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              ▶ Start Free Trial
            </motion.button>
            <motion.button className="fc-btn-ghost" whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
              ▷ See Purchase Demo
            </motion.button>
          </div>
        </motion.div>

        <div className="fc-cta-deco">
          <motion.div className="fc-deco-card fc-deco-card-1" animate={{ y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
          <motion.div className="fc-deco-card fc-deco-card-2" animate={{ y: [0, 12, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="fc-services">
        <div className="fc-services-bg" />
        <div className="fc-services-container">
          <motion.div
            className="fc-services-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Our Services</h2>
            <p>We provide intelligent automation and AI-driven solutions to help businesses scale faster and operate smarter.</p>
          </motion.div>

          <div className="fc-services-grid">
            {services.map(({ icon: Icon, title, desc }, index) => (
              <motion.div
                className="fc-service-card"
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.55 }}
                whileHover={{ y: -8 }}
              >
                <div className="fc-service-icon"><Icon size={26} /></div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <div className="fc-service-glow" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}