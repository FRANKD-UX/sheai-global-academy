import { levels } from "../data/content";
import { curriculumStyle } from "../data/curriculum";
import { BrandWeave } from "./BrandWeave";
/** A code-native adaptation of the original source artwork, never an issued record. */
export function PassportArtwork({
  level = 1,
  stacked = false,
}: {
  level?: number;
  stacked?: boolean;
}) {
  const l = levels[level - 1];
  return (
    <figure
      className={`passport-art ${stacked ? "stacked" : ""}`}
      style={curriculumStyle(level)}
    >
      {stacked && (
        <div className="passport-edition-edges" aria-hidden="true">
          {levels.map((x) => (
            <span key={x.n} style={curriculumStyle(x.n)} />
          ))}
        </div>
      )}
      <div
        className="passport-record"
        role="img"
        aria-label={`Conceptual Level ${l.w} Global Entrepreneurship Passport, ${l.t}`}
      >
        <BrandWeave className="passport-watermark" />
        <div className="record-top">
          <span>
            SHE
            <BrandWeave />
            AI
          </span>
          <small>LEVEL {l.w.toUpperCase()}</small>
        </div>
        <BrandWeave className="record-seal" />
        <div className="record-title">
          <span>GLOBAL ENTREPRENEURSHIP</span>
          <strong>Passport</strong>
        </div>
        <div className="record-bottom">
          <span>LEARNING · PRACTICE · CONTRIBUTION</span>
          <em>{l.t}</em>
        </div>
      </div>
      <figcaption>
        DESIGN CONCEPT · IN DEVELOPMENT · NO RECORDS ISSUED
      </figcaption>
    </figure>
  );
}
