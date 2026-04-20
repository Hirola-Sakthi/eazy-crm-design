import React from "react";
import { cn } from "@/lib/utils";
import "./AnimatedShinyText.css";

/**
 * AnimatedShinyText - Text with a moving reflective gradient
 * Highly-tuned "pulse" shimmer effect based on MagicUI reference.
 */
export const AnimatedShinyText = ({
  children,
  className,
  shimmerWidth = 200,
  ...props
}) => {
  return (
    <span
      style={{
        "--shiny-width": `${shimmerWidth}px`,
      }}
      className={cn(
        "global-animate-shiny-text global-shiny-text-gradient",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
