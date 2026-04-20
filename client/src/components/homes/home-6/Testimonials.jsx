import {
  reviews as staticReviews,
  slidesData as staticSlidesData,
} from "@/data/testimonials";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useTestimonials } from "@/api/content";

export default function Testimonials({ useBackend = true }) {
  // Fetch data from backend if useBackend is true
  const { testimonials: backendTestimonials, loading } = useTestimonials();

  // Transform backend data to match expected format for slidesData
  const slidesData =
    useBackend && backendTestimonials.length > 0
      ? backendTestimonials.map((t) => ({
          rating: t.rating || 5,
          quote: t.quote,
          name: t.name,
          title: t.position || t.company || "",
        }))
      : staticSlidesData;

  // Transform backend data to match expected format for reviews
  const reviews =
    useBackend && backendTestimonials.length > 0
      ? backendTestimonials.map((t) => ({
          name: t.name,
          position: t.position || t.company || "",
          feedback: t.quote,
        }))
      : staticReviews;

  return (
    <div
      id="clients_feedback"
      className="clients-feedback section panel  scrollSpysection"
    >
      <div className="section-outer panel py-6 lg:py-8 xl:py-6 bg-primary text-black rounded-2 lg:rounded-3 m-2">
        <div className="container xl:max-w-xl">
          <div
            className="section-inner panel vstack items-center gap-4 md:gap-6 lg:gap-8 max-w-100"
            data-anime="onview: -100; targets: >*; translateY: [-40, 0]; opacity: [0, 1]; easing: easeOutCubic; duration: 500; delay: anime.stagger(200);"
          >
            <div
              className="panel vstack items-center gap-2 xl:gap-3 text-center"
              data-anime="onview: -100; targets: >*; translateY: [-48, 0]; opacity: [0, 1]; easing: easeOutCubic; duration: 500; delay: anime.stagger(100, {start: 200});"
            >
              <div className="cstack gap-1 py-1 px-3 border border-white rounded-pill">
                <span className="d-inline-block w-4px h-4px rounded-circle bg-primary" />
                <span className="fs-8 fw-bold text-uppercase text-white">
                  Testimonials
                </span>
              </div>
              <p className="h3 lg:h2 xl:h1 m-0 px-2 text-white">
                What our clients say
              </p>
            </div>
            <div className="panel w-100 mask-x">
              <Swiper
                className="swiper"
                slidesPerView={1}
                spaceBetween={16}
                centeredSlides={true}
                loop={true}
                speed={10000}
                modules={[Autoplay]}
                autoplay={{
                  delay: 0, // Negative delay is not valid, setting to 0 for continuous autoplay
                  disableOnInteraction: true,
                  pauseOnMouseEnter: true,
                }}
                allowTouchMove={false}
                breakpoints={{
                  1024: {
                    // Adjust according to your responsive design
                    slidesPerView: 2,
                    spaceBetween: 24,
                  },
                }}
              >
                {slidesData.map((slide, index) => (
                  <SwiperSlide className="swiper-slide" key={index}>
                    <div
                      className="panel vstack justify-between gap-3 p-3 lg:p-4 xl:p-6 bg-white text-black rounded-1-5"
                      style={{ height: "320px" }}
                    >
                      <div className="panel vstack items-start gap-2 lg:gap-4">
                        {/* <div className="rating d-flex gap-0">
                          {Array.from({ length: slide.rating }).map((_, i) => (
                            <img
                              className="icon icon-1"
                              alt="star"
                              data-uc-svg=""
                              key={i}
                              src="/assets/images/star.svg"
                              width="24"
                              height="25"
                            />
                          ))}
                        </div> */}
                        <p className="fs-5 lg:fs-4">“{slide.quote}”</p>
                      </div>
                      <div className="panel mt-2 lg:mt-4">
                        <div className="panel vstack items-start gap-narrow">
                          <div
                            className="rating"
                            style={{
                              display: "flex",
                              gap: "4px",
                              marginBottom: "6px",
                            }}
                          >
                            {Array.from({ length: slide.rating }).map(
                              (_, i) => (
                                <span
                                  key={i}
                                  style={{
                                    fontSize: "18px",
                                    color: "#f5b301",
                                    lineHeight: 1,
                                  }}
                                >
                                  ★
                                </span>
                              ),
                            )}
                          </div>
                          <h6 className="h5 m-0 text-black">{slide.name}</h6>
                          <span className="fs-7 lg:h6 opacity-70">
                            {slide.title}
                          </span>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
