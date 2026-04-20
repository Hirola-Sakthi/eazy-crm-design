import React from "react";
import zunoImg from "/assets/images/template/zunoImg.webp";

const ZunoAiChatSectionOne = () => {
  const defaultSectionContent = {
    titleHighlight: "ZUNO AI",
  };
  const sectionContent = defaultSectionContent;
  return (
    <section className="zuno-ai-chat-section-two">
      <div className="zuno-ai-chat-section-two__container">
        <div className="zuno-ai-chat-section-two__header">
          <h2>
            Meet {" "}
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {sectionContent.titleHighlight}
            </span>{" "}
            <br /> Your Premium Lead Intelligence Assistant
          </h2>
          <p>
            Ask anything about leads, follow-ups, conversions, or pipelines.
            ZUNO AI delivers instant, data-backed insights to close deals
            faster.
          </p>
        </div>
        <div className="zuno-ai-chat-section-two__content">
          <div className="zuno-ai-chat-section-two__questions">
            <div className="zuno-ai-chat-section-two__chip">
              Is this lead ready to convert?
            </div>
            <div className="zuno-ai-chat-section-two__chip">
              When should I follow up?
            </div>
            <div className="zuno-ai-chat-section-two__chip">
              What’s the best closing strategy?
            </div>
            <div className="zuno-ai-chat-section-two__rating">
              ⭐ 4.9/5 trusted by sales teams worldwide
              <div className="zuno-ai-chat-section-two__avatars">
                <img src="https://i.pravatar.cc/40?img=1" alt="" />
                <img src="https://i.pravatar.cc/40?img=2" alt="" />
                <img src="https://i.pravatar.cc/40?img=3" alt="" />
                <img src="https://i.pravatar.cc/40?img=4" alt="" />
                <span>+2k</span>
              </div>
            </div>

            <button className="zuno-ai-chat-section-two__btn">
              Start Free Trial
            </button>
          </div>
          <div className="zuno-ai-chat-section-two__image-wrapper">
            <img src={zunoImg} alt="AI Assistant" />
          </div>
          <div className="zuno-ai-chat-section-two__chat">
            <div className="zuno-ai-chat-section-two__chat-card">
              This lead shows high engagement in the last 48 hours. I recommend
              a personalized follow-up within the next 6 hours.
            </div>

            <div className="zuno-ai-chat-section-two__chat-user">
              Tell me more details.
            </div>

            <div className="zuno-ai-chat-section-two__chat-card">
              Based on behavior patterns, leads like this convert 32% faster
              when contacted with a value-driven proposal.
            </div>
            <div className="zuno-ai-chat-section-two__chat-stop">
              <span className="zuno-ai-chat-section-two__stop-icon">■</span>
              Stop generating
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ZunoAiChatSectionOne;
