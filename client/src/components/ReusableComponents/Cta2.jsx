import { Link } from "react-router-dom";

export default function Cta2({
  title,
  description,
  primaryBtnText,
  primaryBtnLink = "#",
  secondaryBtnText,
  secondaryBtnLink = "#",
}) {
  return (
    <div id="cta" className="cta section panel overflow-hidden">
      <div className="section-outer panel pt-4 sm:pt-6 xl:pt-6">
        <div className="container max-w-xl">
          <div className="section-inner">
            <div
              className="vstack items-center gap-narrow max-w-400px lg:max-w-700px mx-auto text-center"
              data-anime="onview:-100; targets: >*; translateY: [48, 0]; opacity: [0, 1]; easing: easeOutCubic; duration: 500; delay: anime.stagger(100, { start: 200 });"
            >
              <h2 className="h4 lg:h3 m-0">
                {title}
              </h2>

              <p className="fs-6 sm:fs-5 text-dark dark:text-white text-opacity-70 mt-1 lg:mt-2">
                {description}
              </p>

              <div className="cstack sm:hstack justify-center gap-1 lg:gap-2 mt-2 lg:mt-4">
                <Link
                  to={primaryBtnLink}
                  className="btn btn-md w-fit rounded-default bg-white dark:bg-gray-700 dark:text-white border-gray-900 dark:border-white border-opacity-20 hover:border-opacity-40 shadow-xs"
                  style={{ lineHeight: "20px", whiteSpace: "nowrap" }}
                >
                  <i className="icon-1 unicon-play-outline fw-medium text-white" />
                  <span className="text-white">
                    {primaryBtnText}
                  </span>
                </Link>

                <Link
                  to={secondaryBtnLink}
                  className="btn btn-md btn-primary rounded-default text-white shadow-xs w-fit"
                  style={{ lineHeight: "20px" }}
                >
                  {secondaryBtnText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}