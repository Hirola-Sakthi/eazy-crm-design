import React from "react";

import MainImg from "/assets/images/common/manage-money-main-img.png";
import User1 from "/assets/images/common/manage-money-icon-img-1.png";
import User2 from "/assets/images/common/manage-money-icon-img-2.png";
import User3 from "/assets/images/common/manage-money-icon-img-3.png";
import Icon1 from "/assets/images/common/manage-money-icon-img-1.png";
import Icon2 from "/assets/images/common/manage-money-icon-img-2.png";
import AppStore from "/assets/images/common/pay-fast-google-play-img.svg";
import PlayStore from "/assets/images/common/pay-fast-app-store-img.svg";

export default function ManageMoney() {
      const defaultSectionContent = {
    titleHighlight: "Take",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="manage-money">
      <div className="manage-money-wrapper">
        <div className="manage-money-container">
          <div className="manage-money-first-column">
            <div className="manage-money-top-content">
               <h2 className="pay-fast-title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              charge of your <br/>money with Finex!
            </h2>
              <p>
                Finex helps you track, save, and manage money with powerful
                tools designed for modern life.
              </p>
              <div className="manage-money-app-store">
                <img src={AppStore} alt="App Store" />
                <img src={PlayStore} alt="Google Play" />
              </div>
            </div>

            <div className="manage-money-bottom-content">
              <div className="manage-money-people-inline">
                <img src={User1} alt="user" />
                <img src={User2} alt="user" />
                <img src={User3} alt="user" />
                <span>50K+ Happy Users</span>
              </div>

              <p className="manage-money-bottom-text">
                Over 200K people are managing money with more confidence 
                thanks to Finex.
              </p>
            </div>
          </div>
          <div className="manage-money-second-column">
            <div className="manage-money-main-image">
              <img
                src={MainImg}
                alt="Manage Money"
                className="manage-money-banner-image"
              />
              <div className="manage-money-card manage-money-card-one">
                <img src={Icon1} alt="icon" />
                <span>Total Balance</span>
                <h4>$12,000</h4>
              </div>
              <div className="manage-money-card manage-money-card-two">
                <img src={Icon2} alt="icon" />
                <span>Monthly Growth</span>
                <h4>+18%</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
