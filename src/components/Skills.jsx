import React, { useState } from "react";

const groups = {
  DEVELOPMENT: [
    "React",
    "JavaScript",
    "TypeScript",
    "HTML",
    "CSS",
  ],
  DESIGN: [
    "UI / UX",
    "Motion",
    "Interaction",
    "Visual systems",
  ],
  "CREATIVE TECH": [
    "Canvas",
    "Web Audio",
    "Generative Graphics",
    "Creative Coding",
  ],
};

export default function Skills() {
  const [active, setActive] = useState("DEVELOPMENT");

  return (
    <section className="skills-section">
      <div className="section-heading">
        <span className="eyebrow">02 / CAPABILITIES</span>
        <h2>SKILLS</h2>
      </div>

      <div className="skills-layout">
        <div className="skills-nav">
          {Object.keys(groups).map((group) => (
            <button
              key={group}
              className={active === group ? "active" : ""}
              onClick={() => setActive(group)}
            >
              <span>{group}</span>
              <span>↗</span>
            </button>
          ))}
        </div>

        <div className="skills-content">
          <span className="eyebrow">{active}</span>

          <div className="skills-cloud">
            {groups[active].map((skill, index) => (
              <div className="skill-item" key={skill}>
                <span>0{index + 1}</span>
                <strong>{skill}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}