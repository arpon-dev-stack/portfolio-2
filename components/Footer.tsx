const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arpon-das-a21014319/' },
  { label: 'Instagram', href: 'https://www.instagram.com/arpon.front/' },
  { label: 'X', href: 'https://x.com/ArponA64511' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">A<span>/</span>D</span><span className="brand-name">ARPON DAS</span></a>
        <p>Designed with curiosity. Built with code.</p>
        <div className="footer-socials">{socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label} ↗</a>)}</div>
        <span className="copyright">© {new Date().getFullYear()} ARPON DAS. ALL RIGHTS RESERVED.</span>
      </div>
    </footer>
  );
}
