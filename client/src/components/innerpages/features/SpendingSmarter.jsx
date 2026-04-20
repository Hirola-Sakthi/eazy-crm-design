import React from "react";

const IMAGES = [
  "/assets/images/common/spending-smarter-icon-1.svg",
  "/assets/images/common/spending-smarter-icon-2.svg",
  "/assets/images/common/spending-smarter-icon-3.svg",
  "/assets/images/common/spending-smarter-icon-4.svg",
  "/assets/images/common/spending-smarter-icon-5.svg",
  "/assets/images/common/spending-smarter-icon-6.svg",
  "/assets/images/common/spending-smarter-icon-7.svg",
  "/assets/images/common/spending-smarter-icon-8.svg",
  "/assets/images/common/spending-smarter-icon-9.svg",
  "/assets/images/common/spending-smarter-icon-10.svg",
  "/assets/images/common/spending-smarter-icon-1.svg",
  "/assets/images/common/spending-smarter-icon-2.svg",
  "/assets/images/common/spending-smarter-icon-3.svg",
  "/assets/images/common/spending-smarter-icon-4.svg",
  "/assets/images/common/spending-smarter-icon-5.svg",
];

export default function SpendingSmarter() {
  return (
    <section className="spending-smarter-section">
      <ul className="spending-smarter-group">
        {[...IMAGES, ...IMAGES].map((src, index) => (
          <li
            key={index}
            className="spending-smarter-list"
            style={{
              transform: `translateY(${Math.sin(index * 0.8) * 25}px)`,
            }}
          >
            <div className="spending-smarter-wrapper">
              <div className="spending-smarter-bg">
                <img
                  src={src}
                  alt={`Spending smarter ${index + 1}`}
                  className="spending-smarter-img"
                />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
