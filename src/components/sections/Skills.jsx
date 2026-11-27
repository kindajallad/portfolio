import { skillGroups } from '../../data/skills';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader id="skills-title" title="Skills & Technologies" />

        <div className="skills__grid">
          {skillGroups.map((group, i) => (
            <Reveal
              as="article"
              key={group.id}
              className={`skill-tile ${group.span === 'wide' ? 'skill-tile--wide' : ''}`}
              delay={(i % 3) * 80}
              aria-labelledby={`skill-${group.id}`}
            >
              <header className="skill-tile__head">
                <h3 id={`skill-${group.id}`}>{group.title}</h3>
                <p>{group.summary}</p>
              </header>
              <ul role="list" className="skill-tile__items">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
