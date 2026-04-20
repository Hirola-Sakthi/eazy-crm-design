import React from "react";
import { motion } from "framer-motion";
import "../ReusableComponentsCss/CpqProductBundles.css";


const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const CpqProductBundles  = ({
  titleHighlight = "Product",
  title = "Bundles Simplify Complex Offerings",
  leadText,
  description,
  features = [],
}) => {
  return (
    <section className="cpq-product-bundles">
      <div className="cpq-product-bundles__wrapper">
        {/* LEFT */}
        <div className="cpq-product-bundles__left">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
              {titleHighlight}
            </span>{" "}
            {title}
          </motion.h2>

          {leadText && (
            <motion.p
              className="cpq-product-bundles__lead"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              {leadText}
            </motion.p>
          )}

          {description && (
            <motion.p
              className="cpq-product-bundles__desc"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              {description}
            </motion.p>
          )}
        </div>

        {/* RIGHT */}
        <div className="cpq-product-bundles__right">
          {features.map((item, index) => (
            <motion.div
              className="cpq-product-bundles__point"
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
            >
              <span className="cpq-product-bundles__index">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CpqProductBundles ;