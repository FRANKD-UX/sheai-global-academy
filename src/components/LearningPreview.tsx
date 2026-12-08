import type { ReactNode } from "react";
import { TextLink } from "./UI";

export interface LearningPreviewContent {
  eyebrow: string;
  title: string;
  introduction: string;
  objectives: string[];
  reflection?: string;
  availability: "outline" | "authorised-extract" | "unavailable";
  children?: ReactNode;
}

export function LearningPreview({
  content,
}: {
  content: LearningPreviewContent;
}) {
  return (
    <section className="learning-preview section">
      <div className="wrap learning-preview-grid">
        <header>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p>{content.introduction}</p>
          <p className="preview-availability">
            {content.availability === "authorised-extract"
              ? "Authorised learning extract"
              : content.availability === "outline"
                ? "Verified public outline · not a manuscript extract"
                : "Authorised sample content not yet available"}
          </p>
        </header>
        <div className="learning-preview-body">
          <h3>What you can explore</h3>
          <ol>
            {content.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ol>
          {content.reflection && (
            <blockquote>
              <span>Reflection question</span>
              {content.reflection}
            </blockquote>
          )}
          {content.children}
          <TextLink to="/learn/read-it-earn-it">
            See how learning is intended to work
          </TextLink>
        </div>
      </div>
    </section>
  );
}
