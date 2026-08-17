import React from "react";

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <span className="eyebrow">01 / ABOUT</span>
        <h2>WHO I AM</h2>
      </div>

      <div className="about-grid">
        <div className="about-big">
          I BUILD DIGITAL
          <br />
          EXPERIENCES
          <br />
          <span>THAT FEEL ALIVE.</span>
        </div>

        <div className="about-copy">
          <p>
            I'm a creative developer interested in the space between
            technology, design, motion and interaction.
          </p>

          <p>
            I enjoy turning simple ideas into experiences that feel
            different, expressive and memorable.
          </p>

          <div className="obsession">
            <span className="eyebrow">CURRENTLY OBSESSED WITH</span>

            <div className="obsession-list">
              <span>Creative coding</span>
              <span>Motion</span>
              <span>Interactive audio</span>
              <span>Minimal interfaces</span>
              <span>Experimental ideas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}