import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const started = Date.now();

    const timer = setInterval(() => {
      const value = Math.min(
        100,
        Math.floor(((Date.now() - started) / 1200) * 100)
      );

      setProgress(value);

      if (value >= 100) {
        clearInterval(timer);

        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 450);
        }, 200);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [onComplete]);

  const skip = () => {
    setVisible(false);
    setTimeout(onComplete, 300);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="loader-header">
            <span>SAIKOO / UNIVERSE</span>

            <button onClick={skip} data-cursor="SKIP">
              SKIP
            </button>
          </div>

          <div className="loader-main">
            <div className="loader-line">
              <span>INITIALIZING EXPERIENCE</span>
              <strong>{String(progress).padStart(3, "0")}%</strong>
            </div>

            <div className="loader-bar">
              <motion.div
                className="loader-bar-fill"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.08 }}
              />
            </div>

            <div className="loader-status">
              {progress >= 100 ? "SYSTEM READY" : "LOADING SYSTEM"}
            </div>
          </div>

          <div className="loader-footer">
            <span>CREATIVE DEVELOPER</span>
            <span>2026 / 01</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}