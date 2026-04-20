import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import './FeatureRow.css';

// Custom Animated Checkmark Component
const AnimatedCheck = ({ delay = 0, isActive = false }) => (
    <div className="global-feature-row-check">
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <motion.circle
                cx="12"
                cy="12"
                r="10"
                stroke={isActive ? "#1338be" : "#e5e7eb"}
                strokeWidth="2.5"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: delay }}
            />
            <motion.path
                d="M8 12.5L10.5 15L16 9"
                stroke={isActive ? "#1338be" : "#cbd5e1"}
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.5, delay: delay + 0.5 }}
            />
        </svg>
    </div>
);

export default function FeatureRow({
    title,
    titleHighlight,
    description,
    featuresList = [],
    mediaComponent,
    reverse = false
}) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovering, setIsHovering] = useState(false);
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { margin: "-20% 0px -20% 0px" });

    useEffect(() => {
        if (isHovering || !isInView || !featuresList || featuresList.length === 0) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % featuresList.length);
        }, 4000); // 4 seconds delay before changing automatically
        return () => clearInterval(interval);
    }, [isHovering, isInView, featuresList]);

    const handleHover = (index) => {
        setActiveIndex(index);
    };

    return (
        <div ref={containerRef} className="section-outer panel py-6 xl:py-12 overflow-visible bg-white">
            <div className="container px-xl-7">
                {/* Modern Centered Heading */}
                {(title || titleHighlight || description) && (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="text-center global-feature-row-header"
                    >
                        {(title || titleHighlight) && (
                            <h2 className="global-feature-row-title">
                                {titleHighlight && (
                                    <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                                        {titleHighlight}
                                    </span>
                                )}
                                {title}
                            </h2>
                        )}
                        {description && <p className="global-feature-row-desc">{description}</p>}
                    </motion.div>
                )}

                <div 
                    className="row g-6 g-xl-12 position-relative"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                >
                    {/* Media Side Column */}
                    <div className={`col-12 lg:col-5 ${reverse ? 'order-lg-2' : 'order-lg-1'} mb-10 lg:mb-0 global-feature-row-media-col`}>
                        {/* Sticky Card Container */}
                        <div className="global-feature-row-sticky">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, filter: "blur(15px)" }}
                                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                                className="position-relative shadow-5xl overflow-hidden bg-white global-feature-row-media-box"
                            >
                            {/* Stacked Images for Seamless Crossfade */}
                            <div className="position-relative w-100 h-100">
                                {featuresList.map((feature, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, scale: 1.05 }}
                                        animate={{ 
                                            opacity: activeIndex === idx ? 1 : 0, 
                                            scale: activeIndex === idx ? 1 : 1.05,
                                            zIndex: activeIndex === idx ? 10 : 0
                                        }}
                                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                        className="position-absolute w-100 h-100 d-flex align-items-center justify-content-center p-2"
                                        style={{ 
                                            top: 0, left: 0, 
                                            pointerEvents: activeIndex === idx ? 'auto' : 'none' 
                                        }}
                                    >
                                        <div className="global-feature-row-media-inner">
                                            {feature.media ? feature.media : mediaComponent}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Background Glow */}
                            <div className="global-feature-row-glow" />
                        </motion.div>
                    </div>
                </div>

                {/* Scrollable Progressive Feature List */}
                    <div className={`col-12 lg:col-7 ${reverse ? 'order-lg-1' : 'order-lg-2'}`}>
                        <div className="d-flex flex-column gap-1">
                            {featuresList.map((feature, idx) => (
                                <motion.div
                                    layout
                                    key={idx}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: idx * 0.05, layout: { duration: 0.4, ease: "easeOut" } }}
                                    onMouseEnter={() => handleHover(idx)}
                                    onClick={() => handleHover(idx)}
                                    className="py-2 global-feature-row-item"
                                >
                                    <div className="d-flex align-items-start gap-3">
                                        <AnimatedCheck delay={idx * 0.15} isActive={activeIndex === idx} />
                                        <div className="flex-grow-1" style={{ paddingTop: '2px' }}>
                                            <h4 className={`global-feature-row-item-title ${activeIndex === idx ? 'active' : 'global-inactive'}`}>
                                                {feature.title}
                                            </h4>
                                            <AnimatePresence initial={false}>
                                                {activeIndex === idx && feature.desc && (
                                                    <motion.p
                                                        layout
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: "auto" }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        transition={{ duration: 0.4, ease: "easeOut" }}
                                                        className="global-feature-row-item-desc mt-2"
                                                    >
                                                        {feature.desc}
                                                    </motion.p>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}
