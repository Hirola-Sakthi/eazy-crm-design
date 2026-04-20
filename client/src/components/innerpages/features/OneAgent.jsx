import React from "react";
import {
  Bot,
  Cloud,
  Zap,
  ShieldCheck,
  LineChart,
  Smartphone,
  Settings,
} from "lucide-react";
import MainImg from "/assets/images/common/theEazy/footer-main-logo.svg";


export default function OneAgent() {
 const cards = [
    { icon: <Bot size={18} />, text: "AI Agent", className: "pos-1" },
    { icon: <Cloud size={18} />, text: "Cloud Sync", className: "pos-2" },
    { icon: <Zap size={18} />, text: "Fast Process", className: "pos-3" },
    { icon: <ShieldCheck size={18} />, text: "Secure", className: "pos-4" },
    { icon: <LineChart size={18} />, text: "Analytics", className: "pos-5" },
    { icon: <Smartphone size={18} />, text: "Mobile Ready", className: "pos-6" },
    { icon: <Settings size={18} />, text: "Automation", className: "pos-7" },
  ];

  return (
    <section className="one-agent-section">
      <div className="agent-wrapper">
        <div className="agent-image">
          <img
            src={MainImg}
            alt="Agent"
          />
        </div>
        {cards.map((item, index) => (
          <div key={index} className={`agent-card ${item.className}`}>
            <span className="icon">{item.icon}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
