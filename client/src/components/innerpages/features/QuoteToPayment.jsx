 import React, { useEffect } from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import { features3 } from "@/data/features";
import { useFeatures } from "@/api/content";
 
export default function QuoteToPayment({ useBackend = true }) {
  const { features: apiFeatures } = useFeatures("steps");

  // ── Normalise feature data ─────────────────────────────────────────────────
  const features =
    useBackend && apiFeatures?.length > 0
      ? apiFeatures.map((f, idx) => ({
          step:        f.step || String(idx + 1).padStart(2, "0"),
          title:       f.title,
          description: f.description,
          imgSrc:      f.image || features3[idx]?.imgSrc || "/assets/images/template/feature-image-01.jpg",
          altText:     f.title,
          points:      f.points     || features3[idx]?.points     || [],
          link:        f.link?.href ? { href: f.link.href, text: f.link.text || "Learn more" }
                                    : features3[idx]?.link        || null,
          testimonial: features3[idx]?.testimonial || null,
        }))
      : features3;

  // ── IntersectionObserver — fade-up each card when it enters view ──────────
  useEffect(() => {
    const cards = document.querySelectorAll(".ssp-card");
    if (!cards.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ssp-card--visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card) => obs.observe(card));
    return () => obs.disconnect();
  }, [features.length]);

  // ── IntersectionObserver — HR dividers ────────────────────────────────────
  useEffect(() => {
    const dividers = document.querySelectorAll(".ssp-divider");
    if (!dividers.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ssp-divider--visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    dividers.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [features.length]);

  return (
    <div id="main_features" className="main-features section panel">
      <div className="section-outer panel">
        <div className="container sm:max-w-md lg:max-w-lg xl:max-w-xl">
          <div className="section-inner panel">

            {/* ── Section header ── */}
            <div className="panel vstack items-center gap-2 xl:gap-3 mb-4 sm:mb-8 xl:mb-9 sm:max-w-600px xl:max-w-700px mx-auto text-center">
              <div className="ssp-badge">
                <span className="ssp-badge__dot" />
                <span className="ssp-badge__label">Smart</span>
              </div>
              <h2 className="h3 lg:h2 xl:h1 m-0 px-2">
                <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5 mt-2">
                  Smart Features
                </span>{" "}
                for your business
              </h2>
              <p className="fs-6 xl:fs-5 text-dark dark:text-white text-opacity-70">
                We focus on helping you make useful content more accessible with
                an ultimate goal for a good sharing profit as a content creator.
              </p>
            </div>

            {/* ── Feature cards stack ── */}
            <div className="ssp-stack">
              {features.map((feature, i) => (
                <React.Fragment key={i}>

                  {/* Each card is sticky — stacks on top of the previous */}
                  <div
                    className="ssp-card"
                    style={{ zIndex: (i + 1) * 5 }}
                  >
                    <div className="row child-cols col-match justify-between g-4 lg:g-8 xl:g-10">

                      {/* ── Image (right side) ── */}
                      <div className="col-12 sm:col-6 order-1 lg:order-1">
                        <img
                          src={feature.imgSrc}
                          width={780}
                          height={728}
                          alt={feature.altText}
                          className="ssp-img"
                        />
                      </div>

                      {/* ── Text (left side) ── */}
                      <div className="col-12 sm:col-6 order-0 lg:order-0">
                        <div className="ssp-text-outer">
                          <div className="ssp-text-inner">

                            {/* Step row */}
                            <div className="ssp-step">
                              <span className="ssp-step__badge">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <div className="ssp-step__line" />
                            </div>

                            <h3 className="ssp-title">{feature.title}</h3>
                            <p  className="ssp-desc">{feature.description}</p>

                            {/* Points grid */}
                            {feature.points?.length > 0 && (
                              <div className="ssp-points">
                                {feature.points.map((point, idx) => (
                                  <div key={idx} className="ssp-points__card">
                                    <span className="ssp-points__num">
                                      {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <span className="ssp-points__text">{point}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* CTA */}
                            {feature.link && (
                              <a href={feature.link.href} className="ssp-cta">
                                {feature.link.text}
                                <ArrowUpRight size={16} strokeWidth={2.5} />
                              </a>
                            )}
                          </div>

                          {/* Testimonial */}
                          {feature.testimonial && (
                            <div className="ssp-testimonial">
                              <Quote size={20} className="ssp-testimonial__icon" />
                              <p className="ssp-testimonial__quote">
                                {feature.testimonial.quote}
                              </p>
                              <div className="ssp-testimonial__meta">
                                <img
                                  src={feature.testimonial.imgSrc}
                                  alt={feature.testimonial.name}
                                  className="ssp-testimonial__avatar"
                                />
                                <div>
                                  <div className="ssp-testimonial__name">{feature.testimonial.name}</div>
                                  <div className="ssp-testimonial__role">{feature.testimonial.role}</div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Animated divider between cards (not after last) */}
                  {i < features.length - 1 && (
                    <hr className="ssp-divider" />
                  )}

                </React.Fragment>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}