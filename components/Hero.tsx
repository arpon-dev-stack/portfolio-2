import Image from 'next/image';

const facts = [
  { value: 'MERN', label: 'STACK DEVELOPER' },
  { value: '02', label: 'FEATURED PROJECTS' },
  { value: 'BD', label: 'BASED IN BANGLADESH' },
];

export default function Hero() {
  return (
    <section className="hero-reference section-wrap" id="home">
      <div className="hero-ref-topline">
        <div className="hero-ref-specialty">
          <span>FULL-STACK DEVELOPER</span>
          <span>ECONOMICS STUDENT</span>
        </div>
        <div className="hero-ref-availability">
          <span className="availability-dot" />
          OPEN TO OPPORTUNITIES
        </div>
      </div>

      <div className="hero-ref-stage" aria-label="Arpon Das portfolio introduction">
        <p className="hero-ref-backdrop" aria-hidden="true">
  {"PORTFOLIO".split("").map((letter, i) => (
    <span key={i}>{letter}</span>
  ))}
</p>        <div className="hero-ref-portrait">
          <Image
            src="/arpon-hero.png"
            alt="Portrait of Arpon Das"
            priority
            width={544}
            height={723}
            sizes="(max-width: 680px) 90vw, (max-width: 1100px) 62vw, 650px"
          />
        </div>

        <div className="hero-ref-intro">
          <p className="hero-ref-hello">Hello, I&apos;m</p>
          <h1>ARPON DAS<span>.</span></h1>
          <p className="hero-ref-role">DEVELOPER &amp; ECONOMICS STUDENT</p>
          <p className="hero-ref-description">
            I build thoughtful web applications with React, Node.js and modern
            web technologies — combining clean interfaces with practical,
            dependable functionality.
          </p>
          <div className="hero-ref-actions">
            <a className="hero-ref-primary" href="#projects">
              Explore my work <span aria-hidden="true">↘</span>
            </a>
            <a className="hero-ref-secondary" href="/resume.pdf" target="_blank" rel="noreferrer">
              View résumé <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <aside className="hero-ref-aside" aria-label="Profile highlights">
          <div className="hero-ref-aside-note">
            <span className="hero-ref-star" aria-hidden="true">✳</span>
            <span>Thoughtful interfaces.<br />Useful digital products.</span>
          </div>
          <div className="hero-ref-facts">
            {facts.map((fact) => (
              <div className="hero-ref-fact" key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <a className="hero-ref-scroll" href="#about">
        <span /> SCROLL TO EXPLORE
      </a>
    </section>
  );
}
