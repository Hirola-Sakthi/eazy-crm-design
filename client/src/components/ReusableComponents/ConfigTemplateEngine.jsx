import React from "react";
import "../ReusableComponentsCss/ConfigTemplateEngine.css";


const ConfigTemplateEngine = ({
  titleHighlight,
  titleTextStart,
  titleTextEnd,
  description,
  features,
}) => {
  return (
    <section className="config-template-engine">
      <div className="config-template-engine__container">
        <div className="config-template-engine__header">
          <h2>
            {titleTextStart}{" "}
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {titleHighlight}
            </span>{" "}
            {titleTextEnd}
          </h2>

          <p>{description}</p>
        </div>

        <div className="config-template-engine__grid">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="config-template-engine__item">
                <div className="config-template-engine__icon">
                  <Icon size={22} />
                </div>
                <div className="config-template-engine__content">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ConfigTemplateEngine;