import { Briefcase, GraduationCap, Landmark, Mail, MapPin, UserRound } from 'lucide-react';
import { profile } from '../../data/profile';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import './About.css';

export default function About() {
  const { about, strengths, education } = profile;

  const infoRows = [
    { icon: UserRound, label: 'Name', value: profile.name },
    { icon: Briefcase, label: 'Role', value: profile.role },
    { icon: GraduationCap, label: 'Major', value: education.degree },
    { icon: Landmark, label: 'University', value: education.institution },
    profile.publicEmail && { icon: Mail, label: 'Email', value: profile.publicEmail, href: `mailto:${profile.publicEmail}` },
    { icon: MapPin, label: 'Location', value: profile.location },
  ].filter(Boolean);

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader id="about-title" title="About" />

        <div className="about__grid">
          {/* Main introduction card */}
          <Reveal as="article" className="about-card about-card--intro" aria-labelledby="about-intro-title">
            <h3 id="about-intro-title" className="about-card__title">
              {profile.title}
            </h3>
            <p className="about-card__lead">
              I’m <strong>{profile.name}</strong>, {about.lead}
            </p>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          {/* Personal info card */}
          <Reveal as="aside" className="about-card about-card--info" delay={120} aria-labelledby="about-info-title">
            <h3 id="about-info-title" className="about-card__title">
              Personal Info
            </h3>
            <dl className="info-list">
              {infoRows.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="info-row">
                  <span className="info-row__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <dt className="mono">{label}</dt>
                  <dd>{href ? <a href={href}>{value}</a> : value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="about__bring">
          <Reveal as="h3" className="about__bring-title">
            What I bring
          </Reveal>
          <ol role="list" className="principles">
            {strengths.map((s, i) => (
              <Reveal as="li" key={s.title} className="principle" delay={i * 70}>
                {s.step && <span className="principle__step mono">{s.step}</span>}
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
