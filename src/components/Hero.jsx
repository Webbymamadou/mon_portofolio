import React from 'react';
import { motion } from 'framer-motion';

const TECH_ITEMS = [
  'Python',
  'Django REST',
  'FastAPI',
  'PostgreSQL',
  'Docker',
  'Linux & Nginx',
  'CI/CD',
];

export default function Hero() {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="accueil-section" className="hero" style={{ overflow: 'hidden', position: 'relative', height: '750px' }}>
      <div className="home-slider owl-carousel" style={{ position: 'relative', height: '100%' }}>
        <div
          className="slider-item"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'block'
          }}
        >
          <div className="overlay"></div>
          <div className="container-fluid px-md-0" style={{ height: '100%' }}>
            <div className="row d-md-flex no-gutters slider-text align-items-end justify-content-end" style={{ height: '100%', position: 'relative' }}>
              
              {/* Image unique ronde et centrée sur le côté droit */}
              <div className="one-third order-md-last img hero-round-stage">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  className="hero-round-photo"
                >
                  <img
                    src="/images/hero-portrait.jpg"
                    alt="Mamadou Seck"
                  />
                </motion.div>
              </div>

              {/* Panneau de texte sur le côté gauche */}
              <div className="one-forth d-flex align-items-center">
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="text"
                >
                  <span className="subheading">Bonjour, je suis Mamadou Seck</span>
                  <h1 className="mb-3 mt-1" style={{ fontSize: '36px', lineHeight: '1.22' }}>
                    Développeur Backend Python &amp; DevOps |<span> Django, Docker, Linux</span>
                  </h1>
                  <p className="mb-4" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                    Je conçois des API fiables avec Django et FastAPI, de la modélisation des bases de données jusqu’au déploiement conteneurisé sur Linux avec Docker. Disponible immédiatement pour une alternance ou un stage.
                  </p>
                  <p style={{ marginTop: '24px' }}>
                    <a href="#projects-section" onClick={(e) => handleScrollTo(e, 'projects-section')} className="btn btn-primary mr-2">
                      Voir mes projets
                    </a>
                    <a href="/cv_seck.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-outline-primary">
                      Télécharger mon CV
                    </a>
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barre de technologies défilante sur toute la largeur en bas du Hero */}
      <div className="hero-tech-ticker" aria-label="Technologies maîtrisées">
        <div className="hero-tech-ticker-track">
          {[...TECH_ITEMS, ...TECH_ITEMS, ...TECH_ITEMS].map((item, idx) => (
            <React.Fragment key={idx}>
              <span className="ticker-item">{item}</span>
              <span className="ticker-star" aria-hidden="true">&#10022;</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
