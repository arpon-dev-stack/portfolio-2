import Image from 'next/image';

const facts = [
  { value: 'MERN', label: 'STACK DEVELOPER' },
  { value: '02', label: 'FEATURED PROJECTS' },
  { value: 'BD', label: 'BASED IN BANGLADESH' },
];

export default function Hero() {
  return (
    <section className="hero hero-modern section-wrap" id="home">
      <div className="hero-modern-glow" aria-hidden="true" />

      <div className="hero-copy hero-modern-copy">
        <div className="hero-status">
          <span className="availability-dot" />
          MERN STACK DEVELOPER
        </div>

        <p className="hero-kicker">HELLO, I&apos;M ARPON DAS <span>—</span> DEVELOPER</p>

        <h1>
          I turn ideas
          <br />
          into <span className="hero-accent">digital</span>
          <br />
          <span className="hero-outline">experiences.</span>
        </h1>

        <p className="hero-description">
          I build thoughtful web applications with React, Node.js and modern
          web technologies — combining clean interfaces with practical,
          dependable functionality.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <span>↗</span>
          </a>
          <a className="button button-quiet" href="/resume.pdf" target="_blank" rel="noreferrer">
            View résumé <span>↗</span>
          </a>
        </div>

        <div className="hero-modern-facts">
          {facts.map((fact) => (
            <div className="hero-modern-fact" key={fact.label}>
              <strong>{fact.value}</strong>
              <span>{fact.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-visual hero-modern-visual">
        <div className="hero-modern-backplate" aria-hidden="true" />
        <div className="hero-modern-card">
          <div className="portrait-topline">
            <span>PERSONAL PORTFOLIO</span>
            <span>2026 / 01</span>
          </div>

          <div className="hero-modern-photo">
            <Image
              src="/arpon-hero.png"
              alt="Portrait of Arpon Das"
              priority
              className="portrait-image"
              width={420}
              height={440}
              unoptimized
              sizes="(max-width: 680px) 85vw, 420px"
            />
          </div>

          <div className="portrait-caption">
            <div>
              <span className="caption-label">BUILDING FOR THE WEB</span>
              <strong>Arpon Das</strong>
            </div>
            <span className="caption-arrow">↗</span>
          </div>
        </div>

        <div className="hero-modern-note">
          <span className="hero-modern-note-icon">✳</span>
          <span>Curious by nature.<br />Developer by choice.</span>
        </div>

        <div className="hero-modern-side-label">DESIGN · DEVELOP · ITERATE</div>
      </div>

      <a className="scroll-cue" href="#about">
        <span />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}
