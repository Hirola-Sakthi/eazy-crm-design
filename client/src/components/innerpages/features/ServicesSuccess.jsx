import React, { useEffect, useRef } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


const services = [
  {
    id: "01",
    color: "#1338be",
    title: "1-on-1 Virtual Personal Training",
    desc: "My personal training sessions are 100% virtual and are designed specifically for you.",
  },
  {
    id: "02",
    color: "#1338be",
    title: "Virtual Group Training",
    desc: "Live group classes with on-demand access so you can train anytime.",
  },
  {
    id: "03",
    color: "#1338be",
    title: "Yoga",
    desc: "Relax your mind and body with guided yoga sessions.",
  },
  {
    id: "04",
    color: "#1338be",
    title: "Pilates",
    desc: "Improve posture and strengthen muscles with low-impact training.",
  },
  {
    id: "05",
    color: "#1338be",
    title: "HIIT",
    desc: "High-intensity workouts combining strength and cardio.",
  },
];

const containerVariant = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

function TiltCard({ service, itemVariant }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useTransform(mx, [-100, 100], [18, -18]);
  const rotateX = useTransform(my, [-100, 100], [-12, 12]);

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set((px - 0.5) * 200);
    my.set((py - 0.5) * 200);
  }

  return (
    <motion.div
      className="fitness-card"
      variants={itemVariant}
      style={{ rotateX, rotateY }}
      onMouseMove={handleMove}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      whileHover={{ scale: 1.03 }}
    >
      <div className="service-number" style={{ background: service.color }}>
        {service.id}
      </div>

      <div className="service-content">
        <h3>{service.title}</h3>
        <p>{service.desc}</p>
      </div>
    </motion.div>
  );
}

const FitnessSection = () => {
  const wrapRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards = gsap.utils.toArray(".fitness-card", wrapRef.current);

    gsap.from(cards, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: wrapRef.current,
        start: "top 85%",
      },
    });

    cards.forEach((card, i) => {
      gsap.to(card, {
        yPercent: i % 2 === 0 ? -8 : 8,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    // Continuous loop animation
    gsap.to(".service-number", {
      scale: 1.1,
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: "power1.inOut",
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section className="fitness-section">
      <motion.div
        className="fitness-header"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <h1>Ready to sweat?</h1>
        <p className="sub-text">Join virtual training sessions today.</p>
        <p className="desc-text">Train from anywhere with expert guidance.</p>
      </motion.div>

      <motion.div
        ref={wrapRef}
        className="fitness-services"
        variants={containerVariant}
        initial="hidden"
        whileInView="visible"
      >
        {services.map((service) => (
          <TiltCard key={service.id} service={service} itemVariant={itemVariant} />
        ))}
      </motion.div>
    </section>
  );
};

export default FitnessSection;