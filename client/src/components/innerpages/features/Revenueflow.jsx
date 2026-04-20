 import React, { useState, useEffect, useRef } from "react";
import {
  FileText,
  ShoppingCart,
  Receipt,
  RotateCcw,
  CreditCard,
  RefreshCw,
} from "lucide-react";

const features = [
  {
    icon: <FileText />,
    title: "Quotations",
    desc: "Create quotes with approval workflow and one-click conversion.",
    img: "/assets/images/common/sales-order-main-img.png",
  },
  {
    icon: <ShoppingCart />,
    title: "Sales Orders",
    desc: "Draft → Approved → Fulfilled → Delivered status tracking.",
    img: "/assets/images/common/encrypted-card-image-2.png",
  },
  {
    icon: <Receipt />,
    title: "Convert to Invoice",
    desc: "One-click conversion from quotation, proforma, or SO.",
    img: "/assets/images/common/choose-privacy-img.png",
  },
  {
    icon: <RotateCcw />,
    title: "Sales Returns",
    desc: "Process returns with automatic stock reversal.",
    img: "/assets/images/common/sales-order-main-img.png",
  },
  {
    icon: <CreditCard />,
    title: "Credit Notes",
    desc: "Issue credits against invoices for returns and adjustments.",
    img: "/assets/images/common/encrypted-card-image-2.png",
  },
  {
    icon: <RefreshCw />,
    title: "Recurring Invoices",
    desc: "Auto-generate invoices on weekly, monthly, or yearly schedule.",
    img: "/assets/images/common/choose-privacy-img.png",
  },
];

export default function RevenueFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);
  const intervalRef = useRef(null);
  const defaultSectionContent = {
    titleHighlight: "Communication & Productivity Integrations",
  };
  const sectionContent = defaultSectionContent;

  const goTo = (index) => {
    if (index === activeIndex) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveIndex(index);
      setAnimating(false);
    }, 350);
  };

  const startAutoPlay = () => {
    intervalRef.current = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % features.length);
        setAnimating(false);
      }, 350);
    }, 3000);
  };

  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleCardClick = (index) => {
    clearInterval(intervalRef.current);
    goTo(index);
    startAutoPlay();
  };

  return (
    <section className="qt-payment-section">
      <div className="qt-payment-container">

        {/* ── Left: Image (40%) ── */}
        <div className="qt-payment-first-column">
          <div className="qt-payment-slider">
            <div className={`qt-payment-slider-track ${animating ? "qt-payment-fade-out" : "qt-payment-fade-in"}`}>
              <img
                src={features[activeIndex].img}
                alt={features[activeIndex].title}
                className="qt-payment-slide-img"
              />
            </div>
            {/* Active card label badge */}
            <div className={`qt-payment-slide-badge ${animating ? "qt-payment-fade-out" : "qt-payment-fade-in"}`}>
              <span className="qt-payment-slide-badge-icon">
                {features[activeIndex].icon}
              </span>
              <span>{features[activeIndex].title}</span>
            </div>
            {/* Dot indicators */}
            <div className="qt-payment-slider-dots">
              {features.map((_, i) => (
                <button
                  key={i}
                  className={`qt-payment-dot ${i === activeIndex ? "qt-payment-dot-active" : ""}`}
                  onClick={() => handleCardClick(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Right: Content (60%) ── */}
        <div className="qt-payment-second-column">
          <div className="qt-payment-second-column-content">
            <h2 className="qt-payment-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              <br />
               
            </h2>
            <p className="qt-payment-description">
              The Eazy CRM's unified revenue flow means every step from
              quotation to cash receipt happens inside one system. Quotes
              convert to sales orders. Orders convert to invoices. Payments are
              recorded against invoices. Everything is reflected in the ledger
              automatically.
            </p>
          </div>

          <div className="qt-payment-main-cards">
            {features.map((feature, index) => (
              <div
                className={`qt-payment-card ${index === activeIndex ? "qt-payment-card-active" : ""}`}
                key={index}
                onClick={() => handleCardClick(index)}
              >
                <div className="qt-payment-card-icon">{feature.icon}</div>
                <div className="qt-payment-card-content">
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}