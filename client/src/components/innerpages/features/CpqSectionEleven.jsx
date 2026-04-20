"use client";

import React from "react";
import { motion, useAnimation } from "framer-motion";
import {
  Settings,
  BarChart3,
  Rocket,
  ShieldCheck,
  Cloud,
  Database,
  Cpu,
  Zap,
} from "lucide-react";

const cards = [
  {
    id: 1,
    icon: <Settings size={28} />,
    title: "Smart Automation",
    desc: "Automate workflows with intelligent logic.",
  },
  {
    id: 2,
    icon: <BarChart3 size={28} />,
    title: "Real-time Analytics",
    desc: "Track insights with live dashboards.",
  },
  {
    id: 3,
    icon: <Rocket size={28} />,
    title: "Fast Deployment",
    desc: "Ship features faster with confidence.",
  },
  {
    id: 4,
    icon: <ShieldCheck size={28} />,
    title: "Enterprise Security",
    desc: "Compliance-ready secure systems.",
  },
  {
    id: 5,
    icon: <Cloud size={28} />,
    title: "Cloud Ready",
    desc: "Optimized for modern cloud platforms.",
  },
  {
    id: 6,
    icon: <Database size={28} />,
    title: "Data Scalability",
    desc: "Handle growth without bottlenecks.",
  },
  {
    id: 7,
    icon: <Cpu size={28} />,
    title: "AI Powered",
    desc: "Smart decisions with AI engines.",
  },
  {
    id: 8,
    icon: <Zap size={28} />,
    title: "High Performance",
    desc: "Lightning-fast response times.",
  },
];

const DraggableCard = ({ card }) => {
 
  const controls = useAnimation();

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y - rect.height / 2) / rect.height) * -12;
    const rotateY = ((x - rect.width / 2) / rect.width) * 12;

    controls.start({
      rotateX,
      rotateY,
      scale: 1.05,
      transition: { type: "spring", stiffness: 220, damping: 18 },
    });
  };

  const resetCard = () => {
    controls.start({
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      x: 0,
      y: 0,
      transition: { type: "spring", stiffness: 420, damping: 30 },
    });
  };

  return (
    <motion.div
      className="cpq-section-eleven__card"
      animate={controls}
      drag
      dragMomentum={false}
      dragElastic={0.15}
      dragConstraints={{ top: -20, bottom: 20, left: -20, right: 20 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetCard}
      onDragEnd={resetCard}
      whileTap={{ scale: 0.96 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="cpq-section-eleven__icon">{card.icon}</div>
      <h4 className="cpq-section-eleven__card-title">{card.title}</h4>
      <p className="cpq-section-eleven__card-desc">{card.desc}</p>
    </motion.div>
  );
};

const CpqSectionEleven = () => {
     const defaultSectionContent = {
    titleHighlight: "Powerful",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="cpq-section-eleven">
      <div className="cpq-section-eleven__container">
        <div className="cpq-section-eleven__header">
          <h2 className="cpq-section-eleven__title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
            Capabilities
          </h2>
          <p className="cpq-section-eleven__desc">
            Drag cards — hover for immersive 3D depth.
          </p>
        </div>

        <div className="cpq-section-eleven__grid">
          {cards.map((card) => (
            <DraggableCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CpqSectionEleven;
