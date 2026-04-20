import React, { useEffect, useRef } from "react";
import {
  CalendarCheck,
  Lightbulb,
  BarChart3,
  Headphones,
  ArrowUpRight,
} from "lucide-react";


const features = [
  { id: 1, icon: CalendarCheck, title: "Unlimited Consultations", desc: "Schedule as many strategy sessions as needed." },
  { id: 2, icon: Lightbulb, title: "Tailored Solutions", desc: "Customized strategies for your business." },
  { id: 3, icon: BarChart3, title: "Expert Insights", desc: "Data-driven decisions with expert help." },
  { id: 4, icon: Headphones, title: "Ongoing Support", desc: "Continuous help whenever needed." },
  { id: 5, icon: CalendarCheck, title: "Fast Execution", desc: "Quick delivery of solutions." },
  { id: 6, icon: Lightbulb, title: "Creative Ideas", desc: "Innovative and modern thinking." },
];

export default function SuccessNewFeatures() {
  const orbitRef = useRef(null);

  useEffect(() => {
    let angle = 0;

    const animate = () => {
      const cards = orbitRef?.current?.children;
      const total = cards.length;

      angle += 0.2;

      for (let i = 0; i < total; i++) {
        const theta = (360 / total) * i + angle;
        const rad = (theta * Math.PI) / 180;

        const radius = 320; // 🔥 FULL WIDTH CONTROL
        const x = Math.sin(rad) * radius;
        const z = Math.cos(rad) * radius;

        const scale = (z + radius) / (2 * radius);

        cards[i].style.transform = `
          translateX(${x}px)
          translateZ(${z}px)
          scale(${scale})
        `;

        cards[i].style.opacity = scale;
        cards[i].style.zIndex = Math.floor(scale * 100);
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <section className="globe-section">
      
      {/* HEADER */}
      <div className="globe-header">
        <h2>Interactive Feature Experience</h2>
        <p>Experience our features in a dynamic 3D space</p>
      </div>

      {/* GLOBE */}
      <div className="globe-container">
        <div className="orbit" ref={orbitRef}>
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div className="globe-card" key={f.id}>
                
                <div className="feat-icon-wrap">
                  <Icon size={26} color="#fff" />
                </div>

                <h4>{f.title}</h4>
                <p>{f.desc}</p>

                <div className="arrow">
                  <ArrowUpRight size={18} />
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}