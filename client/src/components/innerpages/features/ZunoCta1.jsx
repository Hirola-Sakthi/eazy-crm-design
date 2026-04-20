 import { Apple, Monitor } from "lucide-react";
import { useEffect, useRef } from "react";
 
export default function ZunoCta1() {
  const sectionRef = useRef(null);
  const badgeRef   = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      /* Disable parallax on anything touch/tablet-sized */
      if (window.innerWidth < 1024) return;

      const x = e.clientX / window.innerWidth  - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;

      if (sectionRef.current) {
        sectionRef.current.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
      }
      if (badgeRef.current) {
        /* Keep badge floating animation + add parallax offset */
        badgeRef.current.style.transform =
          `translate(${x * 18}px, ${y * 18}px)`;
      }
    };

    /* Reset transforms when mouse leaves the window */
    const handleMouseLeave = () => {
      if (sectionRef.current) sectionRef.current.style.transform = "";
      if (badgeRef.current)   badgeRef.current.style.transform   = "";
    };

    window.addEventListener("mousemove",  handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove",  handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="zuno-cta1-main">

      

      {/* Full-bleed wrapper */}
      <section className="zuno-cta1-wrapper">
        <div className="zuno-cta1-section" ref={sectionRef}>

          {/* Decorative rings — hidden progressively on small screens via CSS */}
          <div className="zuno-cta1-rings" aria-hidden="true">
            <span className="zuno-cta1-ring zuno-cta1-ring--1" />
            <span className="zuno-cta1-ring zuno-cta1-ring--2" />
            <span className="zuno-cta1-ring zuno-cta1-ring--3" />
          </div>

          {/* Copy + CTA */}
          <div className="zuno-cta1-content">
            <h1 className="zuno-cta1-title">
              A next-gen AI agent,<br />
              in your terminal.
            </h1>

            <p className="zuno-cta1-subtitle">
              Powerful automation meets seamless workflows.
              Manage, analyze, and scale your business faster.
            </p>

            <div className="zuno-cta1-actions">
              <button className="zuno-cta1-btn zuno-cta1-btn--primary">
                <Apple size={17} strokeWidth={1.8} />
                Download for Mac
              </button>
              <button className="zuno-cta1-btn zuno-cta1-btn--ghost">
                <Monitor size={17} strokeWidth={1.8} />
                Download for Windows
              </button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}