import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import BrandIcon from '../common/BrandIcon';
import './ProjectModal.css';

/**
 * Project detail view built on the native <dialog> element:
 * focus is trapped, Escape closes it and focus returns to the trigger.
 */
export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (project && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
      document.documentElement.classList.add('modal-open');
    }
    if (!project && dialog.open) dialog.close();
    return undefined;
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const handleClose = () => {
      document.documentElement.classList.remove('modal-open');
      onClose();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  // Close when the backdrop (the dialog element itself) is clicked.
  const onDialogClick = (e) => {
    if (e.target === dialogRef.current) dialogRef.current.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      onClick={onDialogClick}
    >
      {project && (
        <div className="project-modal__panel">
          <header className="project-modal__header">
            <div>
              <p className="mono project-modal__kind">
                {project.kind}
                {project.context ? ` · ${project.context}` : ''}
              </p>
              <h2 id="project-modal-title">{project.name}</h2>
              <p className="project-modal__tagline">{project.tagline}</p>
            </div>
            <button type="button" className="project-modal__close" onClick={() => dialogRef.current.close()} aria-label="Close project details">
              <X size={20} />
            </button>
          </header>

          <div className="project-modal__content">
            {project.cover && (
              <figure className="project-modal__cover">
                <img src={project.cover.src} alt={project.cover.alt} />
              </figure>
            )}

            <div className="project-modal__layout">
              <aside className="project-modal__aside">
                {project.roles?.length > 0 && (
                  <div>
                    <h3 className="mono">Role</h3>
                    <ul role="list">
                      {project.roles.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <h3 className="mono">Disciplines</h3>
                  <ul role="list" className="tag-list">
                    {project.tags.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <ProjectLinks links={project.links} />
              </aside>

              <div className="project-modal__main">
                <p className="project-modal__summary">{project.summary}</p>
  
                {project.caseStudy?.map((section) => (
                  <section key={section.heading} className="project-modal__section">
                    <h3>{section.heading}</h3>
                    {section.body && <p>{section.body}</p>}
                    {section.list && (
                      <ul>
                        {section.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}

                {project.stack?.length > 0 && (
                  <section className="project-modal__section">
                    <h3>Technology</h3>
                    <div className="stack">
                      {project.stack.map((group) => (
                        <div key={group.area} className="stack__group">
                          <p className="mono">{group.area}</p>
                          <ul role="list" className="tag-list">
                            {group.items.map((item) => (
                              <li key={item} className="tag tag--accent">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </div>

            {project.gallery?.length > 0 && (
              <section className="project-modal__gallery" aria-label={`${project.name} screens`}>
                <h3>Key screens</h3>
                <div className="gallery">
                  {project.gallery.map((shot) => (
                    <figure key={shot.src} className={`gallery__item ${shot.portrait ? 'gallery__item--portrait' : ''}`}>
                      <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
                      <figcaption className="mono">{shot.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

function ProjectLinks({ links }) {
  const hasAny = links?.live || links?.repos?.length;
  if (!hasAny) return null;
  return (
    <div>
      <h3 className="mono">Links</h3>
      <ul role="list" className="project-modal__links">
        {links.live && (
          <li>
            <a href={links.live} target="_blank" rel="noreferrer">
              Live demo <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        )}
        {links.repos?.map((repo) => (
          <li key={repo.url}>
            <a href={repo.url} target="_blank" rel="noreferrer">
              <BrandIcon name="github" size={16} /> {repo.label} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
