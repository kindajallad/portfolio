import { ArrowUpRight } from 'lucide-react';
import Reveal from '../common/Reveal';

export default function ProjectCard({ project, onOpen, index = 0 }) {
  const { name, tagline, kind, tags, cover, context } = project;

  return (
    <Reveal as="article" className="case-card" delay={(index % 3) * 90} aria-labelledby={`p-${project.id}`}>
      {cover && (
        <div className="case-card__media">
          <img
            src={cover.src}
            srcSet={cover.srcSet}
            sizes="(max-width: 680px) calc(100vw - 32px), (max-width: 1024px) 50vw, 400px"
            alt={cover.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
      )}

      <div className="case-card__body">
        <p className="case-card__meta mono">
          <span>{kind}</span>
          {context && <span aria-hidden="true">/</span>}
          {context && <span>{context}</span>}
        </p>
        <h3 id={`p-${project.id}`}>{name}</h3>
        <p className="case-card__tagline">{tagline}</p>

        <ul role="list" className="tag-list">
          {tags.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        {project.links?.caseStudies?.length ? (
          // Several case studies for one product — one Behance link each
          <div className="case-card__ctas">
            {project.links.caseStudies.map((cs) => (
              <a
                key={cs.url}
                href={cs.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn--text"
                aria-label={`${name}: ${cs.label} on Behance (opens in a new tab)`}
              >
                {cs.label} <ArrowUpRight className="icon-move" aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : project.links?.behance ? (
          // UI/UX case studies open directly on Behance
          <a
            href={project.links.behance}
            target="_blank"
            rel="noreferrer"
            className="btn btn--text case-card__cta"
            aria-label={`View ${name} details on Behance (opens in a new tab)`}
          >
            View details <ArrowUpRight className="icon-move" aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            className="btn btn--text case-card__cta"
            onClick={() => onOpen(project.id)}
            aria-label={`View ${name} details`}
          >
            View details <ArrowUpRight className="icon-move" aria-hidden="true" />
          </button>
        )}
      </div>
    </Reveal>
  );
}
