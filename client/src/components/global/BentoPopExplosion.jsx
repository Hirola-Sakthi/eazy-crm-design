import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './BentoPopExplosion.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const BentoPopExplosion = ({ 
  features = [], 
  title = "Bento Pop Explosion",
  titleHighlight = "Pop Explosion",
  subtitle = "Hover cards to make them pop out of the grid, revealing advanced business insights."
}) => {
  const [poppedIndex, setPoppedIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const parts = title.split(titleHighlight);

  return (
    <div className="global-bento-pop-container" id="bentopop">
      <div className="global-bento-pop-header">
        <h2 className="global-bento-pop-title">
          {parts.length > 1 ? (
             <>
               {parts[0]}
               <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
               {parts.slice(1).join(titleHighlight)}
             </>
          ) : title}
        </h2>
        <p className="global-bento-pop-subtitle">{subtitle}</p>
      </div>
      
      <div className="global-bento-pop-grid">
        {features.map((feature, idx) => (
          <BentoPopCard
            key={idx}
            feature={feature}
            index={idx}
            isPopped={poppedIndex === idx}
            onPop={() => setPoppedIndex(poppedIndex === idx ? null : idx)}
            isMobile={isMobile}
          />
        ))}
      </div>
    </div>
  );
};

const BentoPopCard = ({ feature, index, isPopped, onPop, isMobile }) => {
  const variants = {
    rest: {
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      z: 0,
      boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
      borderColor: "rgba(19, 56, 190, 0.08)"
    },
    hover: {
      scale: isMobile ? 1 : 1.05,
      rotateX: isMobile ? 0 : 5,
      rotateY: isMobile ? 0 : 5,
      z: isMobile ? 0 : 50,
      boxShadow: "0 30px 50px rgba(19, 56, 190, 0.15)",
      borderColor: "rgba(19, 56, 190, 0.2)",
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15
      }
    },
    pop: {
      scale: isMobile ? 1.05 : 1.15,
      rotateX: 0,
      rotateY: 0,
      z: 100,
      boxShadow: "0 40px 60px rgba(19, 56, 190, 0.25)",
      borderColor: "rgb(19, 56, 190)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15
      }
    }
  };

  return (
    <motion.div
      className={cn("global-bento-pop-card", isPopped && "global-popped")}
      variants={variants}
      initial="rest"
      whileHover={!isPopped && !isMobile ? "hover" : undefined}
      animate={isPopped ? "pop" : "rest"}
      onClick={onPop}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000
      }}
    >
      <div className="global-bento-pop-glow" />
      <div className="global-bento-pop-content">
        <motion.div
          className="global-bento-pop-icon-wrapper"
          animate={isPopped ? {
            scale: [1, 1.25, 1],
            rotate: [0, 15, -15, 0],
            color: "rgb(19, 56, 190)"
          } : {
            color: "#64748b"
          }}
          transition={{ duration: 0.6, type: "spring" }}
        >
          <IconPlaceholder name={feature.iconName} size={48} />
        </motion.div>
        
        <h3>{feature.title}</h3>
        <p className="global-bento-pop-desc">{feature.description}</p>
        
        <AnimatePresence>
          {isPopped && (
            <motion.div
              className="global-bento-pop-details"
              initial={{ opacity: 0, height: 0, y: 20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {feature.tags && (
                <div className="global-bento-pop-tags">
                  {feature.tags.map(tag => (
                    <span key={tag} className="global-bento-pop-tag">{tag}</span>
                  ))}
                </div>
              )}
              
              <motion.button
                className="global-bento-pop-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More <LucideIcons.ArrowRight size={14} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default BentoPopExplosion;
