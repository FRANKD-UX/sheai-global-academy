export interface Answers {
  knowledge: string;
  goal: string;
  career: string;
  venture: string;
  objective: string;
  time: string;
}
export function recommend(a: Answers) {
  let level =
    a.knowledge === "Starting out"
      ? 1
      : a.knowledge === "Some experience"
        ? 3
        : 4;
  if (a.knowledge !== "Starting out") {
    if (a.goal === "Lead responsibly") level = 6;
    if (a.goal === "Build a business" || a.venture === "I lead a venture")
      level = 7;
    if (a.objective === "Shape strategy") level = 8;
    if (a.objective === "Explore innovation") level = 9;
  }
  return {
    level,
    reason:
      a.knowledge === "Starting out"
        ? "Digital Awareness begins with your existing intelligence and builds a foundation for participation."
        : `Your interest in ${a.goal.toLowerCase()} points to a curriculum focused on practical capability and responsible participation.`,
    pace:
      a.time === "Under an hour"
        ? "Begin with one chapter and one reflective question each week."
        : a.time === "1–3 hours"
          ? "Make space for reading and a practical reflection each week."
          : "Pair your reading with applied work and explore future workshop formats.",
  };
}
