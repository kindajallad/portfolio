import { ArrowUp } from 'lucide-react';
import { navItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/socialLinks';
import { footerStatement } from '../../data/site';
import BrandIcon from '../common/BrandIcon';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <p className="site-footer__name">
              {profile.name}
              <span className="text-gradient">.</span>
            </p>
            <p className="muted">{profile.title}</p>
            <p className="site-footer__statement">{footerStatement}</p>
          </div>

          <nav aria-label="Footer">
            <p className="mono site-footer__heading">Navigate</p>
            <ul role="list" className="site-footer__nav">
              {navItems.filter((item) => item.id !== 'contact').map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mono site-footer__heading">Contact</p>
            <ul role="list" className="site-footer__nav">
              {socialLinks.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    <BrandIcon name={s.icon} size={16} /> {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="mono">
            © {year} {profile.name}
          </p>
          <a href="#home" className="site-footer__top-link">
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
