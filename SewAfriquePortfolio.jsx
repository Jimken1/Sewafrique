import React from "react";
import "./sew_afrique.css";

import Look1 from "./assets/Look1.jpg";
import Look2 from "./assets/Look2.jpg";
import Look3 from "./assets/Look3.jpg";
import Look4 from "./assets/Look4.jpg";
import Look5 from "./assets/Look5.jpg";

export default function SewAfriquePortfolio() {
  const images = [Look1, Look2, Look3, Look4, Look5];

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg" />
        <h1 className="hero__title fade-up">SewAfrique</h1>
        <p className="hero__sub fade-up fade-up--d1">Where African Craft Meets the Future</p>
        <button className="hero__cta fade-up fade-up--d2" 
        onClick={() => document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' })}>Explore Collection</button>
      </section>

      <div className="divider" />

      {/* About */}
      <section className="about">
        <span className="section-label">About</span>
        <p className="about__text">
          SewAfrique is a Nigerian fashion brand redefining African style through
          a futuristic lens. Blending <em>traditional craftsmanship</em> with modern
          silhouettes, we create pieces that celebrate <em>heritage while embracing
          innovation</em>.
        </p>
      </section>

      <div className="divider" />

      {/* Gallery */}
      <section className="gallery" id="gallery">
        <div className="gallery__header">
          <span className="section-label">Gallery</span>
        </div>
        <div className="gallery__grid">
          {images.map((src, index) => (
            <div key={index} className="gallery__item">
              <img src={src} alt={`Look ${index + 1}`} />
              <div className="gallery__overlay">
                <span className="gallery__view">View</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* CTA */}
      <section className="cta-section">
        <h2 className="cta-section__heading">Work with us</h2>
        <p className="cta-section__sub">Ready to wear the future of African fashion?</p>
        <button className="cta-section__btn">Order / Collaborate</button>
      </section>

      {/* Footer */}
      <footer>
        <span className="footer__copy">© {new Date().getFullYear()} SewAfrique. All rights reserved.</span>
        <div className="footer__mark">SA</div>
      </footer>
    </div>
  );
}