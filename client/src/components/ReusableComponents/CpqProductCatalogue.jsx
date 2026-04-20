import React from "react";
import { motion } from "framer-motion";
import "../ReusableComponentsCss/CpqProductCatalogue.css";


const fade = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const CpqProductCatalogue  = ({
  titleHighlight,
  title,
  description,
  image,
  leftItems = [],
  rightItems = [],
}) => {
  return (
    <section className="cpq-product-catalogue">
      <motion.h2
        className="cpq-product-catalogue__title"
        initial="hidden"
        whileInView="visible"
        variants={fade}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="cpq-product-catalogue__title">
          <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
            {titleHighlight}
          </span>{" "}
          {title}
        </h2>
      </motion.h2>

      <motion.p
        className="cpq-product-catalogue__desc"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fade}
      >
        {description}
      </motion.p>

      <div className="cpq-product-catalogue__grid">
        {/* LEFT COLUMN */}
        <div className="cpq-product-catalogue__column">
          {leftItems.map((item, index) => (
            <motion.div
              key={index}
              variants={fade}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="cpq-product-catalogue__item">
                <item.icon />
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* IMAGE */}
        <motion.div
          className="cpq-product-catalogue__image"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <img src={image.src} alt={image.alt} />
        </motion.div>

        {/* RIGHT COLUMN */}
        <div className="cpq-product-catalogue__column">
          {rightItems.map((item, index) => (
            <motion.div
              key={index}
              variants={fade}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="cpq-product-catalogue__item">
                <item.icon />
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CpqProductCatalogue ;