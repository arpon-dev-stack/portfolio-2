import Image from 'next/image';
import { skills } from '../app/assets';

const groups = [
  { title: 'Frontend', description: 'Interfaces & experience', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'React', 'Redux'] },
  { title: 'Backend', description: 'Server-side development', items: ['Node.js', 'Express.js', 'JWT'] },
  { title: 'Database & tools', description: 'Data & workflow', items: ['MongoDB', 'PostgreSQL', 'Git', 'GitHub', 'NPM / PNPM'] },
];

export default function About() {
  return (
    <section className="section section-light" id="about">
      <div className="section-wrap">
        <div className="section-heading">
          <p className="eyebrow">A LITTLE ABOUT ME <span>✳</span></p>
          <h2>Developer by curiosity.<br /><span>Problem-solver by practice.</span></h2>
        </div>
        <div className="about-grid">
          <div className="about-intro">
            <p className="lead-copy">I&apos;m Arpon — a developer from Kushtia, Bangladesh, currently pursuing an Honours degree in Economics.</p>
            <p className="body-copy">My interest in web technology grew into a hands-on journey of learning and building with the MERN stack. I enjoy turning ideas into practical applications, exploring how systems work, and improving the details that make a product easier to use.</p>
            <a className="text-link" href="mailto:arpon.front@gmail.com">Let&apos;s build something useful <span>↗</span></a>
            <div className="about-facts">
              <div><strong>01</strong><span>Curious mindset</span></div>
              <div><strong>02</strong><span>Full-stack focus</span></div>
              <div><strong>03</strong><span>Always learning</span></div>
            </div>
          </div>
          <div className="skills-panel">
            <div className="skills-panel-heading"><div><p className="eyebrow">MY TOOLKIT</p><h3>Skills &amp; technologies</h3></div><span className="skills-count">14</span></div>
            <div className="skill-groups">
              {groups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <div className="skill-group-title"><strong>{group.title}</strong><span>{group.description}</span></div>
                  <div className="skill-pills">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              ))}
            </div>
            <div className="skill-logos" aria-label="Selected technologies">
              {skills.slice(0, 8).map((skill) => (
                <div className="skill-logo" key={skill.id} title={skill.alt}>
                  <Image src={skill.src} alt={skill.alt} width={34} height={34} unoptimized />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
