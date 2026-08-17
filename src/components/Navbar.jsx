import { useEffect, useState } from "react";
import { Command, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  ["WORK", "work"],
  ["ABOUT", "about"],
  ["LAB", "lab"],
  ["TOOLS", "tools"],
  ["CONTACT", "contact"],
];

export default function Navbar({ onCommand }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const keydown = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        onCommand();
      }
    };

    window.addEventListener("keydown", keydown);

    return () => window.removeEventListener("keydown", keydown);
  }, [onCommand]);

  const navigate = (id) => {
    setMenuOpen(false);

    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <header className="navbar">
        <button
          className="navbar-logo"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          data-cursor="TOP"
        >
          <span className="navbar-logo-symbol">/</span>
          <span>SAIKOO</span>
        </button>

        <nav className="navbar-links">
          {links.map(([label, id]) => (
            <button
              key={id}
              onClick={() => navigate(id)}
              data-cursor="OPEN"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="navbar-right">
          <button
            className="navbar-command"
            onClick={onCommand}
            data-cursor="COMMAND"
          >
            <Command size={13} />
            <span>K</span>
          </button>

          <div className="navbar-status">
            <i />
            AVAILABLE
          </div>

          <button
            className="navbar-menu"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Open menu"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="mobile-menu-links">
              {links.map(([label, id], index) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  onClick={() => navigate(id)}
                >
                  <small>0{index + 1}</small>
                  {label}
                </motion.button>
              ))}
            </div>

            <div className="mobile-menu-footer">
              <span>CREATIVE DEVELOPER</span>
              <span>2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}