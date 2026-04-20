import React, { useEffect } from "react";

const CpqSectionSeven = () => {
  const defaultSectionContent = {
    titleHighlight: "Why",
  };
  const sectionContent = defaultSectionContent;

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const rows = document.querySelectorAll(".cpq-section-seven__velocity-row");

    rows.forEach((row) => {
      row._x = 0;
      row.style.transform = "translateX(0px)";
    });

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const velocity = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      rows.forEach((row) => {
        const speed = Number(row.dataset.speed || 0.4);
        const direction = Number(row.dataset.direction || 1);

        row._x += velocity * speed * direction;
        row.style.transform = `translateX(${row._x}px)`;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <section className="cpq-section-seven">
      <h2 className="cpq-section-seven__title">
        <span className="d-inline-flex px-1 bg-secondary text-primary -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5">
          {sectionContent.titleHighlight}
        </span>{" "}
        Choose <br /> Eazy CRM
      </h2>

      <p className="cpq-section-seven__desc">
        We combine creativity, technology, and strategy to deliver powerful
        digital experiences that drive engagement, innovation, and measurable
        business growth.
      </p>

      <div className="cpq-section-seven__velocity-wrapper">
        <div
          className="cpq-section-seven__velocity-row"
          data-speed="0.4"
          data-direction="1"
        >
          • THE EAZY CRM PLATFORM • THE EAZY CRM SYSTEM • THE EAZY CRM SUITE •
          THE EAZY CRM DASHBOARD • THE EAZY CRM WORKSPACE
        </div>

        <div
          className="cpq-section-seven__velocity-row cpq-section-seven__reverse"
          data-speed="0.4"
          data-direction="-1"
        >
          • THE EAZY CRM SOLUTION • THE EAZY CRM AUTOMATION • THE EAZY CRM
          ANALYTICS • THE EAZY CRM OPERATIONS • THE EAZY CRM ECOSYSTEM
        </div>

      </div>
    </section>
  );
};

export default CpqSectionSeven;
