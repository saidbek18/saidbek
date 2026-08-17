import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
export default function Hero() {
  const goWork = () => {
    document.getElementById("work")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero">
      <div className="hero-inner">
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.7 }}
        >
          <span className="hero-live-dot" />
          CREATIVE DEVELOPER / DIGITAL ARTIST
        </motion.div>

        <div className="hero-title">
          <motion.h1
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1.4,
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            I BUILD
          </motion.h1>

          <motion.h1
            className="hero-outline"
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1.5,
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            DIGITAL
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1.6,
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            EXPERIENCES<span className="hero-accent">.</span>
          </motion.h1>
        </div>

        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.95, duration: 0.8 }}
        >
          <div className="hero-description">
            <span>
              I turn code, motion, sound and ideas into
              <br />
              interactive digital experiences that feel alive.
            </span>
          </div>

          <button
            className="hero-button"
            onClick={goWork}
            data-cursor="VIEW"
          >
            <span>EXPLORE WORK</span>
            <ArrowDownRight size={19} />
          </button>

          <div className="hero-meta">
            <div>
              <small>PROJECTS</small>
              <strong>12+</strong>
            </div>

            <div>
              <small>FOCUS</small>
              <strong>CREATIVE TECH</strong>
            </div>

            <div>
              <small>STATUS</small>
              <strong className="hero-status">AVAILABLE</strong>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="hero-coordinate hero-coordinate-top">
        39° 39' N
        <br />
        66° 57' E
      </div>

      <div className="hero-coordinate hero-coordinate-bottom">
        DIGITAL UNIVERSE
        <br />
        VERSION 2026.01
      </div>

      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowUpRight size={14} />
      </motion.div>
    </section>
  );
}