import React, { useState } from "react";

import Img1 from "/assets/images/common/video-template-section-img-1.jpg";
import Img2 from "/assets/images/common/video-template-section-img-2.jpg";
import Img3 from "/assets/images/common/video-template-section-img-3.jpg";
import Img4 from "/assets/images/common/video-template-section-img-4.png";

export default function VideoTemplate() {
  const [activeVideo, setActiveVideo] = useState(null);
  const defaultSectionContent = {
    titleHighlight: "Watch",
  };
  const sectionContent = defaultSectionContent;

  return (
    <>
      <section className="video-template-section">
        <div className="video-template-container">
          <h2 className="video-template-title">
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
            Our Story
          </h2>
          <p className="video-template-desc">
            Discover how we build powerful digital experiences through video.
          </p>

          <div className="video-template-images">
            <div
              className="video-template-card video-template-rotate--6"
              onClick={() => setActiveVideo("/videos/video1.mp4")}
            >
              <img src={Img1} alt="video-template 1" />
              <span className="video-template-play-icon">▶</span>
            </div>

            <div
              className="video-template-card video-template-rotate-0"
              onClick={() => setActiveVideo("/videos/video2.mp4")}
            >
              <img src={Img2} alt="video-template 2" />
              <span className="video-template-play-icon">▶</span>
            </div>

            <div
              className="video-template-card video-template-rotate-6"
              onClick={() => setActiveVideo("/videos/video3.mp4")}
            >
              <img src={Img3} alt="video-template 3" />
              <span className="video-template-play-icon">▶</span>
            </div>

            <div
              className="video-template-card video-template-rotate-12"
              onClick={() => setActiveVideo("/videos/video4.mp4")}
            >
              <img src={Img4} alt="video-template 4" />
              <span className="video-template-play-icon">▶</span>
            </div>
          </div>
        </div>
      </section>

      {activeVideo && (
        <div
          className="video-template-modal"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="video-template-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <video src={activeVideo} controls autoPlay />
          </div>
        </div>
      )}
    </>
  );
}
