import React from "react";

const journey = [
  {
    year: "2024",
    title: "STARTED BUILDING",
    text: "Learning the fundamentals and experimenting with the web.",
  },
  {
    year: "2025",
    title: "EXPLORING CREATIVE DEVELOPMENT",
    text: "Moving beyond ordinary interfaces into motion and interaction.",
  },
  {
    year: "2026",
    title: "BUILDING LARGER EXPERIENCES",
    text: "Combining development, design, audio and visual systems.",
  },
  {
    year: "NOW",
    title: "CREATING THE NEXT THING",
    text: "Exploring ideas that don't fit inside traditional websites.",
  },
];

export default function Timeline() {
  return (
    <section className="timeline-section">
      <div className="section-heading">
        <span className="eyebrow">03 / JOURNEY</span>
        <h2>THE PATH</h2>
      </div>

      <div className="timeline">
        {journey.map((item, index) => (
          <div className="timeline-item" key={item.year}>
            <div className="timeline-line">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>

            <div className="timeline-year">{item.year}</div>

            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}