
import { useEffect, useRef } from "react";

export default function  ZunoCta() {
  const sectionRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (window.innerWidth < 768) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(120,150,255,0.25), transparent 60%)`;
      }
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="zuno-ai-cta-wrap">
      <section className="zuno-ai-cta" ref={sectionRef}>

        {/* LIGHT GLOW */}
        <div className="zuno-ai-cta-glow" ref={glowRef}></div>

        <div className="zuno-ai-cta-inner">

          {/* LEFT */}
          <div className="zuno-ai-cta-left">
            <h1 className="zuno-ai-cta-title">
              <span>Next-generation</span>
              <span>AI agent for</span>
              <span>modern workflows</span>
            </h1>

            <p className="zuno-ai-cta-desc">
              Automate processes, gain insights, and execute tasks seamlessly with intelligent systems built for scale.
            </p>

            <div className="zuno-ai-cta-code">
              $ install quantum-agent
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="zuno-ai-cta-right">
            <div className="zuno-ai-cta-card">

              <p className="zuno-ai-cta-input">
                Organize my workspace and optimize project folders
              </p>

              <div className="zuno-ai-cta-controls">
                <div className="zuno-ai-cta-tags">
                  <span>Local</span>
                  <span>GPT-5</span>
                </div>

                <button className="zuno-ai-cta-send">→</button>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
}