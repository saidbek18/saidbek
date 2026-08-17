import React from "react";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">

        <div className="contact-heading">
          <span className="section-label">
            07 / BOG‘LANISH
          </span>

          <h2>
            BIROR
            <span>G‘OYA BORMI?</span>
          </h2>

          <p>
            Biror loyiha, g‘oya yoki shunchaki
            suhbat uchun men bilan bog‘lanishing mumkin.
          </p>
        </div>

        <div className="contact-links">

          <a
            href="https://t.me/kamolovsaidbek"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <div>
              <span>TELEGRAM</span>
              <strong>@kamolovsaidbek</strong>
            </div>

            <span className="contact-arrow">
              ↗
            </span>
          </a>

          <a
            href="https://instagram.com/kamolovsaiko"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <div>
              <span>INSTAGRAM</span>
              <strong>@kamolovsaiko</strong>
            </div>

            <span className="contact-arrow">
              ↗
            </span>
          </a>

        </div>

        <div className="contact-bottom">
          <span>
            OCHIQ / ALOQAGA TAYYOR
          </span>

          <span>
            UZBEKISTAN
          </span>
        </div>

      </div>
    </section>
  );
}

export default Contact;