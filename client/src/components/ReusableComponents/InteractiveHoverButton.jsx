import React from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A premium animated button that expands on hover.
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button text or label
 * @param {React.ElementType} props.Icon - Optional Lucide icon component (defaults to ArrowRight)
 * @param {string} props.className - Additional classes
 */
export function InteractiveHoverButton({
  children,
  Icon = ArrowRight,
  className,
  ...props
}) {
  return (
    <button
      className={cn("ihb-root group", className)}
      style={{
        position: "relative",
        width: "auto",
        cursor: "pointer",
        overflow: "hidden",
        borderRadius: "9999px",
        border: "1px solid rgba(0,0,0,0.12)",
        padding: "8px 24px",
        textAlign: "center",
        fontWeight: "600",
        backgroundColor: "#fff",
        transition: "all 300ms",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        outline: "none",
      }}
      {...props}
    >
      {/* Default State */}
      <div
        style={{ 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          gap: "8px", 
          transition: "all 300ms" 
        }}
      >
        <div
          className="ihb-dot"
          style={{
            background: "linear-gradient(135deg, rgb(19, 56, 190), rgb(42, 42, 114))",
            height: "8px",
            width: "8px",
            borderRadius: "9999px",
            flexShrink: 0,
            transition: "transform 400ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
        <span
          className="ihb-label"
          style={{
            display: "inline-block",
            transition: "transform 300ms, opacity 300ms",
            whiteSpace: "nowrap",
          }}
        >
          {children}
        </span>
      </div>

      {/* Hover/Reveal State */}
      <div
        className="ihb-reveal"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 20,
          display: "flex",
          height: "100%",
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          gap: "6px",
          transform: "translateX(48px)",
          opacity: 0,
          transition: "transform 300ms, opacity 300ms",
          pointerEvents: "none",
        }}
      >
        <span style={{ lineHeight: "1", color: "#fff", fontWeight: 600 }}>{children}</span>
        {Icon && <Icon size={16} color="#fff" />}
      </div>

      <style>{`
        .ihb-root:hover .ihb-dot {
          transform: scale(120);
        }
        .ihb-root:hover .ihb-label {
          transform: translateX(48px);
          opacity: 0;
        }
        .ihb-root:hover .ihb-reveal {
          transform: translateX(0px) !important;
          opacity: 1 !important;
        }
        /* Ensure text and icon remain white on hover even if parent styles conflict */
        .ihb-root:hover .ihb-reveal * {
          color: #fff !important;
          stroke: #fff !important;
        }
      `}</style>
    </button>
  );
}
