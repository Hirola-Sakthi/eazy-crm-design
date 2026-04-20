 import { WordRotate } from "@/components/global/WordRotate";
import { TextAnimate } from "@/components/global/TextAnimate";

/**
 * ContractHero — Generic hero section component.
 *
 * Props:
 * @param {string}   title          - Static text before the highlighted word
 * @param {string}   highlight      - The highlighted/badge word or phrase
 * @param {string}   titleSuffix    - Static text after the highlight and before the rotating words
 * @param {string[]} rotatingWords  - Array of words for the WordRotate component
 * @param {number}   rotateDuration - Duration (ms) for each word in WordRotate (default: 2500)
 * @param {string}   rotateColor    - CSS color for the rotating word
 * @param {string}   subtitle       - Paragraph text below the title
 * @param {string}   highlightBg    - Tailwind class for highlight badge bg
 * @param {string}   highlightText  - Tailwind class for highlight badge text
 */
export default function ContractHero({
  title,
  highlight,
  titleSuffix,
  rotatingWords,
  rotateDuration,
  rotateColor,
  subtitle,
  highlightBg,
  highlightText,
}) {
  return (
    <section className="contracts-hero-section">
      <div className="measure-ships-wrap">
        <div className="measure-ships-content text-center">
          <h1 className="contracts-hero-title">
            {title}{" "}
            <span
              className={`d-inline-flex px-1 ${highlightBg} ${highlightText} -rotate-1 lg:-rotate-2 rounded-1 lg:rounded-1-5`}
            >
              {highlight}
            </span>{" "}
            {titleSuffix} <br />
            <span style={{ color: rotateColor }}>
              <WordRotate words={rotatingWords} duration={rotateDuration} />
            </span>
          </h1>
          <div className="contracts-hero-subtitle">
            <TextAnimate
              animation="blurInUp"
              by="word"
              className="text-dark dark:text-white text-opacity-80"
            >
              {subtitle}
            </TextAnimate>
          </div>
        </div>
      </div>
    </section>
  );
}