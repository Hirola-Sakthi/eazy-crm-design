import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const images = [
  "https://images.unsplash.com/photo-1556155092-490a1ba16284",
  "https://images.unsplash.com/photo-1551434678-e076c223a692",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
];

const features = [
  {
    title: "Smart Automation",
    desc: "Automate workflows without complex rules.",
  },
  {
    title: "Real-time Insights",
    desc: "Instant analytics across all pipelines.",
  },
  { title: "Secure by Design", desc: "Enterprise-grade security built-in." },
  { title: "Team Collaboration", desc: "Work together with zero friction." },
  { title: "Custom Rules", desc: "Adapt logic to your business needs." },
  { title: "Fast Deployment", desc: "Launch features in days, not months." },
];

export default function EmailCampaignThree() {
  const defaultSectionContent = {
    titleHighlight: "Build",
  };

  const sectionContent = defaultSectionContent;
  return (
    <section className="email-campaign-three">
      <div className="email-campaign-three__container">
        <div className="email-campaign-three__grid">
 
                    <div className="email-campaign-three__content">
            <h2 className="email-campaign-three__title">
              <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
                {sectionContent.titleHighlight}
              </span>{" "}
              Faster <br/>Scale Smarter.
            </h2>

            <p className="email-campaign-three__description">
              A next-generation SaaS platform designed to streamline operations,
              improve visibility, and accelerate growth — without complexity.
            </p>

            <div className="email-campaign-three__cards">
              {features.map((item, index) => (
                <div className="email-campaign-three__card" key={index}>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>   
          <div className="email-campaign-three__slider">
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
              }}
              loop
              speed={900}
              pagination={{ clickable: true }}
              className="email-campaign-three__swiper"
            >
              {images.map((img, index) => (
                <SwiperSlide key={index}>
                  <img src={img} alt="Product Preview" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

        </div>
      </div>
    </section>
  );
}
