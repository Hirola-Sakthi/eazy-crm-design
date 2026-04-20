import React from 'react';
import { motion, useInView, useScroll, useVelocity, useSpring, useTransform, useAnimationFrame, useMotionValue } from 'framer-motion';
import { cn } from "@/lib/utils";
import * as LucideIcons from 'lucide-react';
import './ModernHorizontalHero.css';

/**
 * ModernHorizontalHero - A premium hero component with horizontal scrolling background feature cards.
 * Inspired by MasonryFeatureWall style with 9:16 ratio vertical cards.
 */
const ModernHorizontalHero = ({
  // Main content props
  badgeText = "Announcing Eazy CRM 2.0",
  title = "Unlock Your Team's Potential",
  titleHighlight = "Potential",
  description = "The all-in-one CRM built for rapid scaling. Track leads, close deals, and automate workflows from a single intuitive dashboard.",

  // Button props
  primaryButtonText = "Get Started Free",
  onPrimaryClick = () => { },
  secondaryButtonText = "Schedule Demo",
  onSecondaryClick = () => { },

  // Main dashboard component (usually an image)
  centerImageSrc = null,
  centerComponent = null,

  // Feature cards for horizontal tracks (array of objects with {iconName, title, desc, image})
  topFeatures = [],
  bottomFeatures = [],
  
  // Animation props
  topScrollSpeed = 35, // seconds for full cycle for top row
  bottomScrollSpeed = 40, // slightly slower for parallax effect

  // Styling overrides
  backgroundColor = "radial-gradient(circle at center, rgba(19, 56, 190, 0.1) 0%, rgba(255, 255, 255, 1) 100%)",
  titleColor = "#0f172a",
  primaryButtonGradient = "linear-gradient(135deg, rgb(19, 56, 190) 0%, rgb(42, 42, 114) 100%)",

  // Additional classes
  className = "",
  containerClassName = ""
}) => {

  const headerRef = React.useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  // Fallback Lucide icon component
  const Icon = ({ name, ...props }) => {
    const Component = LucideIcons[name] || LucideIcons.Zap;
    return <Component {...props} />;
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const defaultTopFeatures = [
    { iconName: "Zap", title: "AI Workflows", desc: "Automate complex sales processes with one click.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" },
    { iconName: "Users", title: "Lead Scoring", desc: "Identify high-intent prospects using Zuno AI.", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80" },
    { iconName: "Database", title: "Insight Engine", desc: "Get high-level analytics in seconds.", image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=600&q=80" },
    { iconName: "Globe", title: "Global Sync", desc: "Real-time data replication across regions.", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80" }
  ];

  const defaultBottomFeatures = [
    { iconName: "BarChart3", title: "Live Reporting", desc: "Dynamic dashboards updating with every sale.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80" },
    { iconName: "LayoutGrid", title: "Pipeline View", desc: "Visual drag-and-drop deal management.", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" },
    { iconName: "Smartphone", title: "Native Mobile", desc: "Manage leads directly from iOS app.", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80" },
    { iconName: "Shield", title: "SOC2 Secure", desc: "Enterprise data protected by encryption.", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80" }
  ];

  const featuresToRenderTop = topFeatures.length > 0 ? topFeatures : defaultTopFeatures;
  const featuresToRenderBottom = bottomFeatures.length > 0 ? bottomFeatures : defaultBottomFeatures;

// Sub-component to handle independent scroll-linked velocity marquee
const FeatureMarqueeRow = ({ features, speed, reverse }) => {
  const baseX = useMotionValue(reverse ? -50 : 0);
  
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  // Lower stiffness creates a much smoother, longer drawn-out physics deceleration
  const smoothVelocity = useSpring(scrollVelocity, { 
    damping: 50, 
    stiffness: 100 
  });
  
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 3], { clamp: false });

  // Move distance percent per second to cover 50% cycle in `speed` seconds
  const baseVelocity = 50 / speed; 

  useAnimationFrame((t, delta) => {
    let moveBy = baseVelocity * (delta / 1000); // Percent to move this frame
    let velocityMultiplier = 1 + Math.abs(velocityFactor.get()); // Accelerates when scrolling

    if (reverse) {
      let newX = baseX.get() + (moveBy * velocityMultiplier);
      if (newX >= 0) newX -= 50;
      baseX.set(newX);
    } else {
      let newX = baseX.get() - (moveBy * velocityMultiplier);
      if (newX <= -50) newX += 50;
      baseX.set(newX);
    }
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  const enrichedFeatures = features.map((feat) => ({
    ...feat,
    image: feat.image || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80" // Fallback if absolutely nothing is provided
  }));

  const singleGroup = Array(4).fill(enrichedFeatures).flat();

  // Fallback icon render
  const Icon = ({ name, ...props }) => {
    const Component = LucideIcons[name] || LucideIcons.Zap;
    return <Component {...props} />;
  };

  const generateSegment = () => (
    <div className="global-track-segment">
      {singleGroup.map((feat, idx) => (
        <div key={idx} className="global-horizontal-feature-card">
          {feat.image && (
            <div className="global-card-image-wrapper">
              <img src={feat.image} alt={feat.title} />
            </div>
          )}
          <div className="global-card-content-wrapper">
            <div className="global-card-top">
              <div className="global-card-icon">
                <Icon name={feat.iconName} size={22} />
              </div>
              <h4 className="global-card-title">{feat.title}</h4>
            </div>
            <p className="global-card-desc">{feat.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className={cn("global-hero-global-horizontal-track", reverse && "reverse")}>
      <motion.div className="global-hero-horizontal-track-inner" style={{ x }}>
        {generateSegment()}
        {generateSegment()}
      </motion.div>
    </div>
  );
};

  const titleParts = title.split(titleHighlight);

  return (
    <section
      className={cn("global-modern-horizontal-hero", className)}
      style={{ background: backgroundColor }}
    >
      {/* Background horizontal scrolling carousel linked to scroll velocity */}
      <div className="global-hero-background-carousel">
        <FeatureMarqueeRow features={featuresToRenderTop} speed={topScrollSpeed} reverse={false} />
        <FeatureMarqueeRow features={featuresToRenderBottom} speed={bottomScrollSpeed} reverse={true} />
      </div>

      <motion.div
        className={cn("global-hero-center-content", containerClassName)}
        ref={headerRef}
        variants={containerVariants}
        initial="hidden"
        animate={isHeaderInView ? "visible" : "hidden"}
      >
        <motion.div className="global-hero-header-text" variants={itemVariants}>
          {badgeText && (
            <motion.div
              className="global-hero-badge"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <span className="global-badge-pulse"></span>
              {badgeText}
              <LucideIcons.ChevronRight size={16} />
            </motion.div>
          )}

          <h1 className="global-hero-title" style={{ color: titleColor }}>
            {titleParts.length > 1 ? (
              <>
                {titleParts[0]}
                <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">{titleHighlight}</span>
                {titleParts.slice(1).join(titleHighlight)}
              </>
            ) : title}
          </h1>
          <p className="global-hero-description">{description}</p>
          <div className="global-hero-actions">
            <button
              className="global-hero-btn-primary"
              style={{ background: primaryButtonGradient }}
              onClick={onPrimaryClick}
            >
              {primaryButtonText}
              <LucideIcons.ArrowRight size={20} className="ms-2" />
            </button>
            <button className="global-hero-btn-secondary" onClick={onSecondaryClick}>
              {secondaryButtonText}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ModernHorizontalHero;
