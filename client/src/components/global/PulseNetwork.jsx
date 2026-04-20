import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/lib/utils';
import './PulseNetwork.css';

// Helper to resolve icon components from strings
const IconPlaceholder = ({ name, color, size = 24, className = "" }) => {
  const Component = LucideIcons[name] || LucideIcons.Zap;
  return <Component color={color} size={size} className={className} />;
};

const PulseNetwork = ({ 
  features = [],
  title = "Feature Pulse Network",
  titleHighlight = "Pulse Network",
  subtitle = "Hover any node to see neural connections light up, simulating real-time business intelligence flow."
}) => {
  const [hoveredId, setHoveredId] = useState(null);
  const [connections, setConnections] = useState([]);
  const [nodePositions, setNodePositions] = useState([]);
  const containerRef = useRef(null);

  // Initialize random connections once
  useEffect(() => {
    const conns = [];
    features.forEach((f, i) => {
      features.forEach((g, j) => {
        // Create stable random mesh
        if (i < j && (Math.sin(i * 1234 + j * 5678) > 0.4)) {
          conns.push({ from: i, to: j });
        }
      });
    });
    setConnections(conns);
  }, [features.length]);

  // Sync SVG coordinates with HTML elements
  const updatePositions = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    
    const positions = features.map((_, idx) => {
      const element = document.getElementById(`pulse-node-${idx}`);
      if (element) {
        const rect = element.getBoundingClientRect();
        return {
          x: rect.left + rect.width / 2 - containerRect.left,
          y: rect.top + rect.height / 2 - containerRect.top
        };
      }
      return { x: 0, y: 0 };
    });
    setNodePositions(positions);
  };

  useLayoutEffect(() => {
    updatePositions();
    window.addEventListener('resize', updatePositions);
    return () => window.removeEventListener('resize', updatePositions);
  }, [features, connections]);

  const parts = title.split(titleHighlight);

  return (
    <div className="global-pulse-network-container" id="pulsenetwork">
      <div className="global-pulse-header">
        <h2 className="global-pulse-title">
          {parts.length > 1 ? (
             <>
               {parts[0]}
               <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
               {parts.slice(1).join(titleHighlight)}
             </>
          ) : title}
        </h2>
        <p className="global-pulse-subtitle">{subtitle}</p>
      </div>
      
      <div ref={containerRef} className="global-pulse-network-canvas">
        <svg className="global-pulse-svg">
          {connections.map((conn, idx) => {
            const p1 = nodePositions[conn.from];
            const p2 = nodePositions[conn.to];
            if (!p1 || !p2) return null;

            const isActive = hoveredId === conn.from || hoveredId === conn.to;
            
            return (
              <motion.line
                key={`${conn.from}-${conn.to}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                className={cn("global-pulse-line", isActive && "active")}
                stroke={isActive ? "rgb(19, 56, 190)" : "rgba(19, 56, 190, 0.15)"}
                strokeWidth={isActive ? 3 : 1}
                initial={{ pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: 1, opacity: isActive ? 1 : 0.6 }}
                transition={{ 
                   pathLength: { duration: 1.5, ease: "easeInOut", delay: idx * 0.02 },
                   stroke: { duration: 0.3 },
                   strokeWidth: { duration: 0.3 }
                }}
              />
            );
          })}
        </svg>
        
        <div className="global-pulse-nodes">
          {features.map((feature, idx) => (
            <PulseNode
              key={idx}
              id={idx}
              feature={feature}
              isHovered={hoveredId === idx}
              onHover={setHoveredId}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const PulseNode = ({ id, feature, isHovered, onHover }) => {
  return (
    <motion.div
      id={`pulse-node-${id}`}
      className={cn("global-pulse-node", isHovered && "active")}
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <motion.div
        className="global-pulse-node-core"
        animate={isHovered ? {
          boxShadow: "0 0 30px rgba(19, 56, 190, 0.4)"
        } : {}}
      >
        <div className="global-pulse-icon-wrapper">
          <IconPlaceholder 
            name={feature.iconName} 
            size={32} 
            className={cn("global-pulse-icon", isHovered ? "global-text-white" : "global-text-slate-500")} 
          />
        </div>
        
        {/* Animated Rings */}
        <AnimatePresence>
          {isHovered && (
             <>
               <motion.div
                 className="global-pulse-ring ring-1"
                 initial={{ scale: 1, opacity: 0.8 }}
                 animate={{ scale: 1.8, opacity: 0 }}
                 transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
               />
               <motion.div
                 className="global-pulse-ring ring-2"
                 initial={{ scale: 1, opacity: 0.8 }}
                 animate={{ scale: 1.6, opacity: 0 }}
                 transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
               />
             </>
          )}
        </AnimatePresence>
      </motion.div>
      
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="global-pulse-tooltip"
            initial={{ opacity: 0, y: 15, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 10, x: "-50%" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <h4>{feature.title}</h4>
            <p>{feature.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PulseNetwork;
