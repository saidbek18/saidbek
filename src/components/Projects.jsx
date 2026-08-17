import React, { useState } from "react";
import projects from "../data/projects";

const filters = ["ALL", "WEB", "CREATIVE", "UI", "AUDIO"];

export default function Projects() {
  const [filter, setFilter] = useState("ALL");
  const [active, setActive] = useState(null);

  const visible =
    filter === "ALL"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section className="projects-section" id="work">
      <div className="section-heading">
        <div>
          <span className="eyebrow">SELECTED WORK / 2024—2026</span>
          <h2>PROJECTS</h2>
        </div>

        <div className="project-filters">
          {filters.map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-list">
        {visible.map((project, index) => (
          <article
            className="project-row"
            key={project.id}
            onClick={() => setActive(project)}
          >
            <span className="project-number">{project.id}</span>

            <div className="project-main">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="project-meta">
              <span>{project.category}</span>
              <span>{project.year}</span>
            </div>

            <div className="project-arrow">↗</div>
          </article>
        ))}
      </div>

      {active && (
        <div className="project-modal-backdrop" onClick={() => setActive(null)}>
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setActive(null)}
            >
              ×
            </button>

            <span className="eyebrow">
              PROJECT / {active.id}
            </span>

            <h2>{active.title}</h2>

            <p className="modal-description">
              {active.description}
            </p>

            <div className="modal-info">
              <div>
                <small>CATEGORY</small>
                <strong>{active.category}</strong>
              </div>

              <div>
                <small>YEAR</small>
                <strong>{active.year}</strong>
              </div>

              <div>
                <small>TECHNOLOGIES</small>
                <strong>{active.tech.join(" / ")}</strong>
              </div>
            </div>

            <div className="modal-preview">
              <span>PROJECT PREVIEW</span>
              <div className="preview-grid" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}