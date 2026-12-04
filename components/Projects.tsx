import Image from 'next/image';
import { projects } from '../app/assets';

const details = [
  {
    number: '01',
    title: 'Bus Ticket Booking',
    category: 'FULL-STACK WEB APPLICATION',
    description: 'A bus booking experience where authenticated users can explore travel routes and reserve available seats. Bus service providers can manage schedules, reserve seats and review booking analytics.',
    stack: ['React', 'Express.js', 'MongoDB', 'JWT'],
    href: 'https://book-ticket-arpon.netlify.app/',
    image: projects[1].src,
    alt: 'Bus ticket booking application preview',
  },
  {
    number: '02',
    title: 'E-commerce Website',
    category: 'FRONTEND WEB APPLICATION',
    description: 'A shopping interface where users can browse products and add items to their cart, with a focus on a clear and straightforward shopping flow.',
    stack: ['React', 'Redux'],
    href: 'https://shopeasearpon.netlify.app/',
    image: projects[0].src,
    alt: 'E-commerce website preview',
  },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="section-wrap">
        <div className="projects-heading">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK <span>✳</span></p>
            <h2>Things I&apos;ve<br /><span>been building.</span></h2>
          </div>
          <p className="projects-intro">A selection of projects where I put ideas into practice, learned by doing and worked across the frontend and backend.</p>
        </div>
        <div className="project-list">
          {details.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-image-wrap">
                <div className="project-image-top"><span>PROJECT / {project.number}</span><span>↗</span></div>
                <Image src={project.image} alt={project.alt} width={800} height={600} unoptimized className="project-image" />
                <a className="image-overlay-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}>VIEW LIVE DEMO ↗</a>
              </div>
              <div className="project-info">
                <p className="eyebrow">{project.category}</p>
                <div className="project-title-row"><h3>{project.title}</h3><span className="project-number">{project.number}</span></div>
                <p className="body-copy">{project.description}</p>
                <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <a className="text-link" href={project.href} target="_blank" rel="noreferrer">Explore project <span>↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
