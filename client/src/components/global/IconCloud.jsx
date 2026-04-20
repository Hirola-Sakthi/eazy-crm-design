import React, { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * IconCloud — Interactive 3D spherical cloud using native CSS perspective
 * 
 * Props:
 *   icons {Array} — List of Lucide icon components or SVG nodes
 */
export function IconCloud({ icons = [], className }) {
  const [iconPositions, setIconPositions] = useState([]);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const numIcons = icons.length;
    const offset = 2 / numIcons;
    const increment = Math.PI * (3 - Math.sqrt(5));
    const newPositions = [];

    for (let i = 0; i < numIcons; i++) {
      const y = i * offset - 1 + offset / 2;
      const r = Math.sqrt(1 - y * y);
      const phi = i * increment;
      const x = Math.cos(phi) * r;
      const z = Math.sin(phi) * r;
      newPositions.push({ x, y, z, id: i });
    }
    setIconPositions(newPositions);
  }, [icons]);

  useEffect(() => {
    let animId;
    const autoRotate = () => {
      if (!isDragging) {
        setRotation((prev) => ({
          x: prev.x + 0.005,
          y: prev.y + 0.005,
        }));
      }
      animId = requestAnimationFrame(autoRotate);
    };
    animId = requestAnimationFrame(autoRotate);
    return () => cancelAnimationFrame(animId);
  }, [isDragging]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastMousePos.x;
    const dy = e.clientY - lastMousePos.y;
    setRotation((prev) => ({
      x: prev.x + dy * 0.01,
      y: prev.y + dx * 0.01,
    }));
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative flex h-[400px] w-[400px] items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing",
        className
      )}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{ perspective: "800px" }}
    >
      <div
        className="relative flex h-full w-full justify-center items-center"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {iconPositions.map((pos, index) => {
          // Calculate 3D rotation based on mouse/auto drag
          const cosX = Math.cos(rotation.x);
          const sinX = Math.sin(rotation.x);
          const cosY = Math.cos(rotation.y);
          const sinY = Math.sin(rotation.y);

          // Apply rotation matrix
          const rotatedX = pos.x * cosY - pos.z * sinY;
          const rotatedZ = pos.x * sinY + pos.z * cosY;
          const rotatedY = pos.y * cosX + rotatedZ * sinX;

          // Convert to 3D CSS transform instead of scaling
          const translateRadius = 160; 
          
          return (
            <div
              key={index}
              className="absolute flex items-center justify-center transition-all"
              style={{
                transform: `translate3d(${rotatedX * translateRadius}px, ${rotatedY * translateRadius}px, ${rotatedZ * translateRadius}px)`,
                opacity: Math.max(0.1, (rotatedZ + 1.5) / 2.5), // Fade objects in the back
                zIndex: Math.round(rotatedZ * 100),
                backfaceVisibility: "hidden", // Prevents blurring
              }}
            >
              <div 
                className="text-neutral-500 hover:text-primary transition-colors cursor-pointer"
                style={{ 
                  // Keep the icon itself facing the camera by reversing the container's rotation, 
                  // or just let it be 3D. A flat icon in 3D looks cool.
                  width: "48px", 
                  height: "48px" 
                }}
              >
                {typeof icons[index] === 'object' || typeof icons[index] === 'function' ? (
                   React.isValidElement(icons[index]) ? icons[index] : React.createElement(icons[index], { size: 48, strokeWidth: 1.5 })
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
