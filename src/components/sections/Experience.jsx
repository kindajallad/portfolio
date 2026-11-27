import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Award, Maximize2, X } from 'lucide-react';
import { experience } from '../../data/experience';
import { projects } from '../../data/projects';
import Reveal from '../common/Reveal';
import SectionHeader from '../common/SectionHeader';
import './Experience.css';

const statusLabel = {
  'in-progress': 'In progress',
  completed: 'Completed',
  ongoing: 'Ongoing',
};

// Main Behance link for a project (first case study when there are several).
const behanceUrl = (p) => p.links?.behance || p.links?.caseStudies?.[0]?.url;

function ProjectTile({ project: p, onOpenProject }) {
  const external = behanceUrl(p);
  const content = (
    <>
      <span className="training-project__thumb">
        {p.cover && (
          <img src={p.cover.src} srcSet={p.cover.srcSet} sizes="200px" alt="" loading="lazy" decoding="async" />
        )}
      </span>
      <span className="training-project__name">
        {p.name}
        {external ? <ArrowUpRight size={15} aria-hidden="true" /> : <Maximize2 size={13} aria-hidden="true" />}
      </span>
    </>
  );

  // UI/UX case studies open on Behance; others (e.g. ModelJudge) open the in-site details.
  return external ? (
    <a
      href={external}
      target="_blank"
      rel="noreferrer"
      className="training-project"
      aria-label={`${p.name} case study on Behance (opens in a new tab)`}
    >
      {content}
    </a>
  ) : (
    <button type="button" className="training-project" onClick={() => onOpenProject(p.id)} aria-label={`View ${p.name} details`}>
      {content}
    </button>
  );
}

// Gallery of projects produced during a training program.
function TrainingProjects({ ids, onOpenProject }) {
  const items = ids.map((id) => projects.find((p) => p.id === id)).filter(Boolean);
  return (
    <div className="training-projects">
      <p className="mono training-projects__label">
        {items.length === 1 ? 'Project from this training' : 'Projects from this training'}{' '}
        <span aria-hidden="true">· {items.length}</span>
      </p>
      <ul role="list" className="training-projects__grid">
        {items.map((p) => (
          <li key={p.id}>
            <ProjectTile project={p} onOpenProject={onOpenProject} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Certificate viewer built on the native <dialog> (focus trap, Escape to close).
function CertificateDialog({ certificate, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (certificate && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add('modal-open');
    }
    if (!certificate && dialog.open) dialog.close();
  }, [certificate]);

  useEffect(() => {
    const dialog = ref.current;
    const handleClose = () => {
      document.documentElement.classList.remove('modal-open');
      onClose();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      className="cert-dialog"
      aria-labelledby="cert-dialog-title"
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {certificate && (
        <div className="cert-dialog__panel">
          <header className="cert-dialog__header">
            <div>
              <p className="mono cert-dialog__issuer">{certificate.issuer}</p>
              <h2 id="cert-dialog-title">{certificate.title}</h2>
            </div>
            <button type="button" className="cert-dialog__close" onClick={() => ref.current.close()} aria-label="Close certificate">
              <X size={20} />
            </button>
          </header>
          <img className="cert-dialog__image" src={certificate.image} alt={certificate.alt} />
          {certificate.url && (
            <a href={certificate.url} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm cert-dialog__verify">
              Verify credential <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </dialog>
  );
}

function CertificateButton({ item, onOpen }) {
  const cert = item.certificate;
  if (!cert?.image && !cert?.url) return null;
  // Image → open the viewer; link only → open the credential page.
  return cert.image ? (
    <button type="button" className="cert-button" onClick={() => onOpen(item)}>
      <Award size={16} aria-hidden="true" /> View certificate
    </button>
  ) : (
    <a href={cert.url} target="_blank" rel="noreferrer" className="cert-button">
      <Award size={16} aria-hidden="true" /> View certificate <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

export default function Experience({ onOpenProject }) {
  const [openCert, setOpenCert] = useState(null);

  const openCertificate = (item) =>
    setOpenCert({
      ...item.certificate,
      title: item.program || item.role,
      issuer: item.org,
      alt: item.certificate.alt || `${item.program || item.role} certificate — ${item.org}`,
    });

  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeader id="experience-title" title="Experience & Training" />

        <ol role="list" className="timeline">
          {experience.map((item) => (
            <Reveal as="li" key={item.id} className="timeline__item">
              <div className="timeline__marker" aria-hidden="true" />
              <div className="timeline__meta">
                <span className={`status status--${item.status}`}>{statusLabel[item.status]}</span>
                {item.period && <span className="mono timeline__period">{item.period}</span>}
                <span className="mono timeline__type">{item.type}</span>
                <CertificateButton item={item} onOpen={openCertificate} />
              </div>

              <div className="timeline__content">
                <h3>{item.role}</h3>
                <p className="timeline__org">
                  {item.org}
                  {item.program && item.program !== item.role && <span> · {item.program}</span>}
                </p>
                <p className="timeline__summary">{item.summary}</p>


                <ul className="timeline__points">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>

                {item.projects?.length > 0 && <TrainingProjects ids={item.projects} onOpenProject={onOpenProject} />}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <CertificateDialog certificate={openCert} onClose={() => setOpenCert(null)} />
    </section>
  );
}
