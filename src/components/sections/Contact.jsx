import { ArrowUpRight, Mail } from 'lucide-react';
import { socialLinks } from '../../data/socialLinks';
import { profile } from '../../data/profile';
import BrandIcon from '../common/BrandIcon';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import './Contact.css';

export default function Contact() {
  const email = profile.publicEmail;

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__intro">
          <SectionHeader
            id="contact-title"
            title="Contact"
            intro="Open to software engineering, frontend, UI/UX and AI opportunities, collaborations and conversations."
          />

          {email && (
            <Reveal className="contact__email">
              <a href={`mailto:${email}`} className="btn btn--primary">
                <Mail aria-hidden="true" /> Send me an email
              </a>
            </Reveal>
          )}
        </div>

        <Reveal className="contact__elsewhere" delay={120}>
          <p className="mono contact__elsewhere-label">Find me elsewhere</p>
          <ul role="list" className="contact__links">
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noreferrer" aria-label={`${s.label} — ${s.handle} (opens in a new tab)`}>
                  <BrandIcon name={s.icon} size={20} />
                  <span className="contact__link-label">{s.label}</span>
                  <span className="contact__link-handle mono">{s.handle}</span>
                  <ArrowUpRight className="contact__link-arrow" size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
