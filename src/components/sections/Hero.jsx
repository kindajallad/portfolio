import { ArrowDownRight, ArrowRight, Download } from 'lucide-react';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/socialLinks';
import BrandIcon from '../common/BrandIcon';
import PortraitFrame from './PortraitFrame';
import './Hero.css';

const disciplines = ['Software Engineering', 'Web Design & Development'];

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow enter">Hello, I’m</p>

          <h1 id="hero-title" className="hero__name enter" style={{ '--enter-delay': '80ms' }}>
            Kinda <em className="text-gradient">Jallad</em>
          </h1>

          <p className="hero__title enter" style={{ '--enter-delay': '160ms' }}>
            {profile.title}
          </p>

          <p className="hero__intro enter" style={{ '--enter-delay': '240ms' }}>
            {profile.heroIntro}
          </p>

          <div className="hero__actions enter" style={{ '--enter-delay': '320ms' }}>
            <a href="#projects" className="btn btn--primary">
              Explore My Work <ArrowDownRight className="icon-move" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--ghost">
              Get in Touch <ArrowRight className="icon-move" aria-hidden="true" />
            </a>
            {profile.resumeUrl && (
              <a href={profile.resumeUrl} className="btn btn--text" download>
                <Download aria-hidden="true" /> Resume
              </a>
            )}
          </div>

          <div className="hero__meta enter" style={{ '--enter-delay': '400ms' }}>
            <ul role="list" className="hero__disciplines" aria-label="Disciplines">
              {disciplines.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <ul role="list" className="hero__social" aria-label="Social profiles">
              {socialLinks.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                    <BrandIcon name={s.icon} size={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hero__visual enter" style={{ '--enter-delay': '200ms' }}>
          <PortraitFrame />
          {profile.focus && (
            <div className="hero__caption">
              <p className="hero__focus">
                <span className="status status--in-progress">Now</span>
                {profile.focus}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
