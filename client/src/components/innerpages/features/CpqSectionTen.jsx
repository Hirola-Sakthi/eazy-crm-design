"use client"

import React, { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const CARD_WIDTH = 320
const GAP = 20

const cards = [
  {
    id: 1,
    title: "Smart Automation",
    desc: "Automate workflows and reduce manual effort with intelligent logic.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
  },
  {
    id: 2,
    title: "Real-time Insights",
    desc: "Track performance metrics with real-time analytics dashboards.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  },
  {
    id: 3,
    title: "Scalable Architecture",
    desc: "Built to grow with your business without performance loss.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
  },
  {
    id: 4,
    title: "Enterprise Security",
    desc: "Advanced security layers to protect critical business data.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
  },
  {
    id: 5,
    title: "Fast Integration",
    desc: "Plug into your existing tools with minimal setup time.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
  },
  
]

const CpqSectionTen = () => {
    const defaultSectionContent = {
    titleHighlight: "Powerful ",
  };
  const sectionContent = defaultSectionContent;
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const totalDistance = (cards.length - 1) * (CARD_WIDTH + GAP)
  const x = useTransform(scrollYProgress, [0, 1], [0, -totalDistance])

  return (
    <section className="cpq-section-ten">
      <div className="cpq-section-ten__header">
        <h2 className="cpq-section-ten__title">
        <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
          {sectionContent.titleHighlight}
        </span>{" "}
        Features <br/>Built for Growth
      </h2>
        <p className="cpq-section-ten__desc">
          Scale faster, work smarter, and stay ahead with our modern platform.
        </p>
      </div>
      <div ref={containerRef} className="cpq-section-ten__scroll-container">
        <div className="cpq-section-ten__sticky">
          <motion.div className="cpq-section-ten__cards" style={{ x }}>
            {cards.map((card) => (
              <div key={card.id} className="cpq-section-ten__card">
                <div className="cpq-section-ten__image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="cpq-section-ten__content">
                  <span className="cpq-section-ten__index">
                    0{card.id}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CpqSectionTen