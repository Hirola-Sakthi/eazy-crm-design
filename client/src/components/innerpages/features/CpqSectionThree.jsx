import React, { useState, useEffect } from "react";
import { Settings, Layers, Monitor, Package } from "lucide-react";

const stepsData = [
  {
    title: "Ordered and Approved",
    description: "Your order has been placed.",
    cards: [
      {
        icon: Settings,
        title: "Custom Options",
        desc: "Choose product options like size, color, and additional features.",
      },
      {
        icon: Layers,
        title: "Layers Setup",
        desc: "Configure product layers properly for correct order structure.",
      },
      {
        icon: Monitor,
        title: "Preview",
        desc: "Check your product preview to verify all configurations.",
      },
      {
        icon: Package,
        title: "Finalize",
        desc: "Confirm all product details and submit for approval.",
      },
    ],
  },
  {
    title: "Packed",
    description: "Your item has been picked up.",
    cards: [
      {
        icon: Settings,
        title: "Packing Step 1",
        desc: "Preparing the item carefully to avoid damage.",
      },
      {
        icon: Layers,
        title: "Packing Step 2",
        desc: "Securing the package with protective materials.",
      },
      {
        icon: Monitor,
        title: "Packing Step 3",
        desc: "Quality check to ensure proper packing.",
      },
      {
        icon: Package,
        title: "Packing Step 4",
        desc: "Ready to ship and handed to courier.",
      },
    ],
  },
  {
    title: "Shipped",
    description: "Your item has been shipped.",
    cards: [
      {
        icon: Settings,
        title: "Shipment Step 1",
        desc: "Courier assigned and package is in transit.",
      },
      {
        icon: Layers,
        title: "Shipment Step 2",
        desc: "Tracking updates are available.",
      },
      {
        icon: Monitor,
        title: "Shipment Step 3",
        desc: "Package moving through logistics, nearing destination.",
      },
      {
        icon: Package,
        title: "Shipment Step 4",
        desc: "Preparing for handover to customer.",
      },
    ],
  },
  {
    title: "Delivered",
    description: "Your item has been delivered.",
    cards: [
      {
        icon: Settings,
        title: "Delivery Step 1",
        desc: "Package reached local hub for final distribution.",
      },
      {
        icon: Layers,
        title: "Delivery Step 2",
        desc: "Out for delivery via local courier.",
      },
      {
        icon: Monitor,
        title: "Delivery Step 3",
        desc: "Delivery in progress and approaching customer.",
      },
      {
        icon: Package,
        title: "Delivery Step 4",
        desc: "Order received by customer successfully.",
      },
    ],
  },
];

const CpqSectionThree = () => {
  const defaultSectionContent = {
    titleHighlight: "Our",
  };

  const sectionContent = defaultSectionContent;
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % stepsData.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="cpq-section-three">
      <div className="cpq-section-three__header">
        <h2 className="cpq-section-three__title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {sectionContent.titleHighlight}
          </span>{" "}
          Process
        </h2>
        <p className="cpq-section-three__description">
          Follow the steps to see how your product progresses from order to
          delivery. Each step is carefully handled for quality, safety, and
          timely updates.
        </p>
      </div>

      <div className="cpq-section-three__content">
        <div className="cpq-section-three__steps">
          {stepsData.map((step, index) => (
            <div key={index} className="cpq-section-three__step">
              <div
                className={`cpq-section-three__step-icon ${index <= currentStep ? "active" : ""}`}
              >
                {index + 1}
              </div>
              <div className="cpq-section-three__step-text">
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
              {index !== stepsData.length - 1 && (
                <div className="cpq-section-three__step-line">
                  <div
                    className="cpq-section-three__line-fill"
                    style={{
                      height: `${
                        index < currentStep
                          ? 100
                          : index === currentStep
                            ? 50
                            : 0
                      }%`,
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="cpq-section-three__cards">
          {stepsData[currentStep].cards.map((card, i) => (
            <div key={i} className="cpq-section-three__card">
              <div className="cpq-section-three__card-icon">
                <card.icon size={20} />
              </div>
              <h5>{card.title}</h5>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CpqSectionThree;
