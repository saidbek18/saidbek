import React from "react";

function Footer() {
  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="site-footer">

      <div className="footer-main">

        <div className="footer-brand">
          <span className="section-label">
            08 / YAKUN
          </span>

          <h2>
            SAID<span>BEK.</span>
          </h2>

          <p>
            G‘oyalarni kod, dizayn va tajriba
            orqali raqamli dunyoga aylantiraman.
          </p>
        </div>

        <div className="footer-column">
          <span className="footer-title">
            BO‘LIMLAR
          </span>

          <button onClick={() => goTo("work")}>
            ISHLAR ↗
          </button>

          <button onClick={() => goTo("about")}>
            MEN HAQIMDA ↗
          </button>

          <button onClick={() => goTo("lab")}>
            LABORATORIYA ↗
          </button>

          <button onClick={() => goTo("tools")}>
            VOSITALAR ↗
          </button>

          <button onClick={() => goTo("contact")}>
            BOG‘LANISH ↗
          </button>
        </div>

        <div className="footer-column">
          <span className="footer-title">
            IJTIMOIY TARMOQLAR
          </span>

          <a
            href="https://t.me/kamolovsaidbek"
            target="_blank"
            rel="noreferrer"
          >
            TELEGRAM ↗
          </a>

          <a
            href="https://instagram.com/kamolovsaiko"
            target="_blank"
            rel="noreferrer"
          >
            INSTAGRAM ↗
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB ↗
          </a>
        </div>

      </div>

      <div className="footer-big-text">
        DIGITAL
        <span>UNIVERSE</span>
      </div>

      <div className="footer-line" />

      <div className="footer-bottom">

        <span>
          © 2026 SAIDBEK
        </span>

        <span>
          KOD × DIZAYN × QIZIQISH
        </span>

        <span className="footer-online">
          <i />
          ONLINE
        </span>

      </div>

    </footer>
  );
}

export default Footer;