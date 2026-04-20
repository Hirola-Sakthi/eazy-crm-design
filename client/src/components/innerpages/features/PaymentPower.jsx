import React from "react";
import CenterMainImage from "/assets/images/common/payment-power-center-main-img.svg";
import Icon1 from "/assets/images/common/payment-power-icon-1.svg";
import Icon2 from "/assets/images/common/payment-power-icon-2.svg";
import Icon3 from "/assets/images/common/payment-power-icon-3.svg";
import Icon4 from "/assets/images/common/payment-power-icon-4.svg";
import Icon5 from "/assets/images/common/payment-power-icon-5.svg";
import Icon6 from "/assets/images/common/payment-power-icon-6.svg";
import Icon7 from "/assets/images/common/payment-power-icon-7.svg";




export default function PaymentPower() {
  return (
    <section className="payment-power-section">
      <div className="payment-power-container">
        <div className="payment-power-cards-container">
          <div className="payment-power-left-container">
            <div className="column offset">
              <div className="payment-power">
                <img src={Icon1} alt="" />
                <p className="payment-power-text">Fast Setup</p>
              </div>
              <div className="payment-power">
                <img src={Icon2} alt="" />
                <p className="payment-power-text">Secure Payments</p>
              </div>
            </div>

            <div className="column">
              <div className="payment-power">
                <img src={Icon3} alt="" />
                <p className="payment-power-text">Low Fees</p>
              </div>
              <div className="payment-power">
                <img src={Icon4} alt="" />
                <p className="payment-power-text">Auto Settlement</p>
              </div>
              <div className="payment-power">
                <img src={Icon5} alt="" />
                <p className="payment-power-text">24/7 Support</p>
              </div>
            </div>

            <div className="column offset">
              <div className="payment-power">
                <img src={Icon6} alt="" />
                <p className="payment-power-text">Global Access</p>
              </div>
              <div className="payment-power">
                <img src={Icon7} alt="" />
                <p className="payment-power-text">Easy Dashboard</p>
              </div>
            </div>
          </div>
          <div className="payment-power-center-container">
            <img src={CenterMainImage} alt="Payment Power" />
          </div>
          <div className="payment-power-right-container">
            <div className="payment-power right-card">
              <img src={Icon1} alt="" />
              <h4>Flexible Plans</h4>
              <p>Choose payment options that fit your business.</p>
              <button>Learn More</button>
            </div>

            <div className="payment-power right-card">
              <img src={Icon1} alt="" />
              <h4>Instant Settlements</h4>
              <p>Get your payments settled quickly and securely.</p>
              <button>Get Started</button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
