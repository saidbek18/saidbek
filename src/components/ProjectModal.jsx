import React, { useEffect } from "react";

export default function ProjectModal({
  project,
  onClose,
  onNext,
  onPrev,
}) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && onNext) onNext();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose, onNext, onPrev]);

  if (!project) return null;

  return (
    <div className="project-modal" onClick={onClose}>
      <div
        className="project-modal-inner"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="project-modal-close"
          onClick={onClose}
          aria-label="Close project"
        >
          CLOSE ×
        </button>

        <div className="project-modal-top">
          <span>
            {project.number || "01"} / PROJECT
          </span>

          <span>
            {project.year || "2026"}
          </span>
        </div>

        <div className="project-modal-hero">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
            />
          ) : (
            <div className="project-modal-placeholder">
              <span>{project.title}</span>
            </div>
          )}

          <div className="project-modal-overlay">
            <span>{project.category || "CREATIVE"}</span>

            <h2>{project.title}</h2>
          </div>
        </div>

        <div className="project-modal-content">

          <div className="project-modal-overview">
            <span className="modal-label">
              OVERVIEW
            </span>

            <p>
              {project.description ||
                "A digital experience built around interaction, motion and visual experimentation."}
            </p>
          </div>

          <div className="project-modal-info">

            <div>
              <span className="modal-label">
                CATEGORY
              </span>

              <strong>
                {project.category || "CREATIVE DEVELOPMENT"}
              </strong>
            </div>

            <div>
              <span className="modal-label">
                YEAR
              </span>

              <strong>
                {project.year || "2026"}
              </strong>
            </div>

            <div>
              <span className="modal-label">
                ROLE
              </span>

              <strong>
                DESIGN / DEVELOPMENT
              </strong>
            </div>

          </div>

          {project.technologies?.length > 0 && (
            <div className="project-modal-tech">
              <span className="modal-label">
                TECHNOLOGIES
              </span>

              <div className="tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.features?.length > 0 && (
            <div className="project-modal-features">

              <span className="modal-label">
                FEATURES
              </span>

              <div className="feature-list">
                {project.features.map((feature, index) => (
                  <div key={feature}>
                    <span>
                      0{index + 1}
                    </span>

                    <strong>
                      {feature}
                    </strong>
                  </div>
                ))}
              </div>

            </div>
          )}

          <div className="project-modal-actions">

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="modal-action primary"
              >
                LIVE EXPERIENCE ↗
              </a>
            )}

            {project.source && (
              <a
                href={project.source}
                target="_blank"
                rel="noreferrer"
                className="modal-action"
              >
                SOURCE CODE ↗
              </a>
            )}

          </div>

        </div>

        <div className="project-modal-navigation">

          <button
            onClick={onPrev}
            disabled={!onPrev}
          >
            ← PREVIOUS
          </button>

          <span>
            ESC TO CLOSE
          </span>

          <button
            onClick={onNext}
            disabled={!onNext}
          >
            NEXT →
          </button>

        </div>

      </div>
    </div>
  );
}