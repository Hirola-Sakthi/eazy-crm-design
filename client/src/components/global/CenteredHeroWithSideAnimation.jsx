import React from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from "@/lib/utils";
import * as LucideIcons from 'lucide-react';
import './CenteredHeroWithSideAnimation.css';

/**
 * CenteredHeroWithSideAnimation - A premium hero component with split content:
 * - Centered text and main dashboard/image
 * - Animated scrolling feature cards on the left/right sides
 */
const CenteredHeroWithSideAnimation = ({
  // Main content props
  title = "One Platform Every business spend under control",
  titleHighlight = "platform",
  description = "Gain visibility and control over every spend like never before",

  // Button props
  primaryButtonText = "Signup for free",
  primaryButtonIcon = "→",
  onPrimaryClick = () => { },
  secondaryButtonText = "Request demo",
  onSecondaryClick = () => { },

  // Main center component (can be image or any React component)
  centerComponent = null,
  centerComponentAlt = "Main Dashboard",
  centerImageSrc = null,

  // Left side components (array of small components/elements)
  leftComponents = [],
  // Right side components (array of small components/elements)
  rightComponents = [],

  // Animation props
  leftAnimationSpeed = 25, // seconds for full cycle
  rightAnimationSpeed = 25,
  scrollDirectionLeft = "left", // 'left' or 'right' (mapped to up/down in CSS)
  scrollDirectionRight = "right",

  // Styling props (overrides)
  backgroundColor = "radial-gradient(ellipse 550px 450px at center 55%, rgba(19, 56, 190, 0.08) 50%, rgba(255, 199, 64, 0) 100%)",
  titleColor = "#0f172a",
  descriptionColor = "#4b5563",
  primaryButtonGradient = "linear-gradient(135deg, rgb(19, 56, 190) 0%, rgb(42, 42, 114) 100%)",
  secondaryButtonBorderColor = "rgb(19, 56, 190)",

  // Additional classes
  className = "",
  containerClassName = "",

  // Responsive breakpoints
  hideSideAnimationOnMobile = true,
  mobileBreakpoint = 991
}) => {

  // Icon helper
  const Icon = ({ name, ...props }) => {
    const Component = LucideIcons[name] || LucideIcons.Zap;
    return <Component {...props} />;
  };

  // For framer-motion scroll animations
  const headerRef = React.useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  // Render left side animated components
  const renderLeftComponents = () => {
    if (leftComponents.length === 0) {
      return (
        <div className="hero-side-placeholder left-placeholder">
          <div className="global-hero-side-component">
            <div className="global-hero-side-icon"><Icon name="Smartphone" size={32} /></div>
            <h4>Mobile App</h4>
            <p>Manage on the go</p>
          </div>
          <div className="global-hero-side-component">
            <div className="global-hero-side-icon"><Icon name="CreditCard" size={32} /></div>
            <h4>Smart Cards</h4>
            <p>Real-time tracking</p>
          </div>
          <div className="global-hero-side-component">
            <div className="global-hero-side-icon"><Icon name="BarChart3" size={32} /></div>
            <h4>Analytics</h4>
            <p>Deep insights</p>
          </div>
        </div>
      );
    }

    return (
      <div className="global-hero-side-components-wrapper">
        {leftComponents.map((component, idx) => (
          <div key={idx} className="global-hero-side-component">
            {component}
          </div>
        ))}
      </div>
    );
  };

  // Render right side animated components
  const renderRightComponents = () => {
    if (rightComponents.length === 0) {
      return (
        <div className="hero-side-placeholder right-placeholder">
          <div className="global-hero-side-component">
            <div className="global-hero-side-icon"><Icon name="Lock" size={32} /></div>
            <h4>Security</h4>
            <p>Bank-grade protection</p>
          </div>
          <div className="global-hero-side-component">
            <div className="global-hero-side-icon"><Icon name="Zap" size={32} /></div>
            <h4>Fast Setup</h4>
            <p>Minutes, not days</p>
          </div>
          <div className="global-hero-side-component">
            <div className="global-hero-side-icon"><Icon name="Globe" size={32} /></div>
            <h4>Global Reach</h4>
            <p>Multi-currency</p>
          </div>
        </div>
      );
    }

    return (
      <div className="global-hero-side-components-wrapper">
        {rightComponents.map((component, idx) => (
          <div key={idx} className="global-hero-side-component">
            {component}
          </div>
        ))}
      </div>
    );
  };

  // Split title safely
  const titleParts = title.split(titleHighlight);

  return (
    <section
      className={cn("global-centered-hero-section", className)}
      style={{ background: backgroundColor }}
    >
      <motion.div
        className={cn("global-centered-hero-content", containerClassName)}
        ref={headerRef}
        variants={containerVariants}
        initial="hidden"
        animate={isHeaderInView ? "visible" : "hidden"}
      >
        <motion.div className="global-centered-hero-text-container" variants={itemVariants}>
          <h2 className="global-centered-hero-title" style={{ color: titleColor }}>
            {titleParts.length > 1 ? (
              <span className="global-title-highlight">
                {titleParts[0]}
                <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                  {titleHighlight}
                </span>
                {titleParts.slice(1).join(titleHighlight)}
              </span>
            ) : (
              title
            )}
          </h2>

          <p className="global-centered-hero-desc" style={{ color: descriptionColor }}>
            {description}
          </p>

          <div className="global-centered-hero-button-wrap">
            <button
              className="global-hero-btn-primary"
              style={{ background: primaryButtonGradient }}
              onClick={onPrimaryClick}
            >
              {primaryButtonText}
              {primaryButtonIcon && <span className="global-btn-icon">{primaryButtonIcon}</span>}
            </button>
            <button
              className="global-hero-btn-secondary"
              style={{ borderColor: secondaryButtonBorderColor, color: "inherit" }}
              onClick={onSecondaryClick}
            >
              {secondaryButtonText}
            </button>
          </div>
        </motion.div>

        <div className="global-centered-hero-dashboard">
          {/* Left Side Animated Components */}
          <div
            className={cn("global-hero-animation left", hideSideAnimationOnMobile && "global-hide-on-mobile")}
            style={{
              '--animation-speed': `${leftAnimationSpeed}s`
            }}
          >
            <div className={cn("global-hero-scroll-container", `global-hero-scroll-${scrollDirectionLeft}`)}>
              <div className="global-hero-scroll-track">
                {renderLeftComponents()}
                <div className="hero-scroll-track-duplicate">
                  {renderLeftComponents()}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Animated Components */}
          <div
            className={cn("global-hero-animation right", hideSideAnimationOnMobile && "global-hide-on-mobile")}
            style={{
              '--animation-speed': `${rightAnimationSpeed}s`
            }}
          >
            <div className={cn("global-hero-scroll-container", `global-hero-scroll-${scrollDirectionRight}`)}>
              <div className="global-hero-scroll-track">
                {renderRightComponents()}
                <div className="hero-scroll-track-duplicate">
                  {renderRightComponents()}
                </div>
              </div>
            </div>
          </div>

          {/* Center Main Component */}
          <motion.div
            className="global-hero-dashboard-image"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {centerComponent ? (
              centerComponent
            ) : centerImageSrc ? (
              <img src={centerImageSrc} alt={centerComponentAlt} />
            ) : (
              <div className="global-hero-default-center">
                <div className="global-hero-default-icon"><LucideIcons.Target size={80} /></div>
                <h3>Eazy CRM Dashboard</h3>
                <p>Everything your team needs in one central hub.</p>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default CenteredHeroWithSideAnimation;
