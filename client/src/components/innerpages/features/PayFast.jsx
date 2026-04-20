import React from "react";
import BannerImage from "/assets/images/common/pay-fast-main-banner-img.png";
import AppStore from "/assets/images/common/pay-fast-google-play-img.svg";
import PlayStore from "/assets/images/common/pay-fast-app-store-img.svg";
import { CircleCheck } from "lucide-react";

export default function PayFast() {
  const defaultSectionContent = {
    titleHighlight: "Fast",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="pay-fast-section">
      <div className="pay-fast-wrapper">
        <div className="pay-fast-first-colmn-wrapper">
          <div className="pay-fast-first-column">
            <div className="d-flex align-items-center justify-start pay-fast-minititle">
              <div className="cstack gap-1 py-1 px-2 border rounded-pill">
                <span className="d-inline-block w-4px h-4px rounded-circle bg-primary dark:bg-secondary" />
                <span className="fs-8 fw-bold text-uppercase text-black">
                  PAY FAST
                </span>
              </div>
            </div>
            <h2 className="pay-fast-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              & Secure Online Payments
            </h2>
            <p className="pay-fast-desc">
              Accept payments instantly with high security and seamless checkout
              experience across all devices.
            </p>
            <div className="pay-fast-column-bottom">
              <img src={AppStore} alt="App Store" />
              <img src={PlayStore} alt="Google Play" />
            </div>
            <div className="pay-fast-bottom-content">
              <div className="pay-fast-bottom-item">
                <span className="icon"><CircleCheck /></span>
                <span>Secure Payments</span>
              </div>
              <div className="pay-fast-bottom-item">
                <span className="icon"><CircleCheck /></span>
                <span>Instant Transfer</span>
              </div>
            </div>
          </div>
          <div className="pay-fast-second-colmn-wrapper">
            <div className="pay-fast-image-wrapper">
              <img
                src={BannerImage}
                alt="PayFast App"
                className="pay-fast-banner-image"
              />
            </div>
            <div className="pay-fast-card card-one">
              <h4>10K+</h4>
              <p>Daily Transactions</p>
            </div>

            <div className="pay-fast-card card-two">
              <h4>99.9%</h4>
              <p>Success Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
