import { useEffect, useRef } from "react";


const awards = [
  {
    id: "_01",
    name: "Site Of The Day",
    info: "Product Design",
    logo: "https://cdn.prod.website-files.com/68dbb9a72b91c794d0cdd10c/691f70a4d79ee987e421eb6f_Award-Logo-1.svg",
    alt: "Award Logo 1",
  },
  {
    id: "_02",
    name: "Digital Excellence",
    info: "Product Design",
    logo: "https://cdn.prod.website-files.com/68dbb9a72b91c794d0cdd10c/691f70a5faea2e596666c01d_Award-Logo-2.svg",
    alt: "Award Logo 2",
  },
  {
    id: "_03",
    name: "Creative Agency",
    info: "Product Design",
    logo: "https://cdn.prod.website-files.com/68dbb9a72b91c794d0cdd10c/691f70a491a4ccc771a374f2_Award-Logo-3.svg",
    alt: "Award Logo 3",
  },
  {
    id: "_04",
    name: "Innovative Design",
    info: "Product Design",
    logo: "https://cdn.prod.website-files.com/68dbb9a72b91c794d0cdd10c/691f70a4ba2a084159b55c22_Award-Logo-4.svg",
    alt: "Award Logo 4",
  },
  {
    id: "_05",
    name: "Top Branding",
    info: "Product Design",
    logo: "https://cdn.prod.website-files.com/68dbb9a72b91c794d0cdd10c/691f70a47e51e2d0471e6f72_Award-Logo-5.svg",
    alt: "Award Logo 5",
  },
  {
    id: "_06",
    name: "Web Innovation",
    info: "Product Design",
    logo: "https://cdn.prod.website-files.com/68dbb9a72b91c794d0cdd10c/691f70a46eb2ff136b8bb324_Award-Logo-6.svg",
    alt: "Award Logo 6",
  },
];

function AwardsSection() {
  const gridRef = useRef(null);

  // IntersectionObserver — mirrors Webflow's scroll-triggered entrance
  useEffect(() => {
    const items = gridRef.current?.querySelectorAll(".award-item-wrap");
    if (!items) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section awards">
      <div className="container">
        <div className="awards-vh-wrap">
          <div className="awards-grid-wrap" ref={gridRef}>
            {awards.map((award) => (
              <div
                key={award.id}
                className={`award-item-wrap ${award.id}`}
              >
                <div className="single-award-wrap">
                  <div className="award-contents-wrap">
                    <div className="award-infos-wrap">
                      <h3 className="award-name">{award.name}</h3>
                      <div className="award-info">{award.info}</div>
                    </div>
                    <div className="award-logo-wrap">
                      <img
                        src={award.logo}
                        loading="lazy"
                        alt={award.alt}
                        className="award-logo"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-border-top" />
      <div className="section-border-bottom" />
    </section>
  );
}

export default AwardsSection;