import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './TactileSwitchBoard.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const TactileSwitchBoard = ({
  features = [],
  title = "Tactile Switch Board",
  titleHighlight = "Switch Board",
  subtitle = "Flip our core modules to inspect the underlying high-performance architecture."
}) => {
  const parts = title.split(titleHighlight);

  return (
    <div className="global-switchboard-container" id="switchboard">
      <div className="global-switchboard-header">
        <h2 className="global-switchboard-title">
          {parts.length > 1 ? (
            <>
              {parts[0]}
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
              {parts.slice(1).join(titleHighlight)}
            </>
          ) : title}
        </h2>
        <p className="global-switchboard-subtitle">{subtitle}</p>
      </div>

      <div className="global-switchboard-grid">
        {features.map((feature, idx) => (
          <SwitchCard key={idx} feature={feature} index={idx} />
        ))}
      </div>
    </div>
  );
};

const SwitchCard = ({ feature, index }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="global-switch-card-scene" 
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <motion.div
        className="global-switch-card-cube"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
      >
        {/* FRONT FACE */}
        <div className="global-switch-face global-front">
          <div className="switch-content">
            <div className="global-switch-icon-box">
              <IconPlaceholder name={feature.iconName} size={56} color="#1338be" />
            </div>

            <h3>{feature.title}</h3>
            <p>{feature.description}</p>

            <div className="global-switch-flick-hint">
              <span>Hover to View Specs</span>
              <LucideIcons.Rotate3d size={16} />
            </div>
          </div>

          {/* Decorative Corner Plugs */}
          <div className="global-card-plug global-top-left" />
          <div className="global-card-plug global-top-right" />
          <div className="global-card-plug global-bottom-left" />
          <div className="global-card-plug global-bottom-right" />
        </div>

        {/* BACK FACE */}
        <div className="global-switch-face global-back">
          <div className="global-switch-tech-overlay">
            <div className="global-tech-header">
              <LucideIcons.Cpu size={24} />
              <h4>Specifications</h4>
            </div>

            <ul className="global-tech-specs-list">
              {feature.techSpecs?.map((spec, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isFlipped ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1 + 0.3 }}
                >
                  <LucideIcons.CheckCircle2 size={12} className="global-text-secondary" />
                  <span>{spec}</span>
                </motion.li>
              ))}
            </ul>

            <div className="global-tech-footer">
              <span className="global-api-label">NODE ENDPOINT</span>
              <code className="text-[#1338be]">{feature.apiEndpoint || `/crm/v3/logic/${feature.title.toLowerCase()}`}</code>
            </div>
          </div>

          {/* Decorative Circuit Lines */}
          <div className="global-circuit-decor" />
        </div>
      </motion.div>
    </div>
  );
};

export default TactileSwitchBoard;
