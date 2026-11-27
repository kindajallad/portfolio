import { useMemo, useState } from 'react';
import { projectFilters, projects } from '../../data/projects';
import SectionHeader from '../common/SectionHeader';
import ProjectFilter from '../projects/ProjectFilter';
import ProjectCard from '../projects/ProjectCard';
import '../projects/Projects.css';

export default function Projects({ onOpenProject }) {
  const [filter, setFilter] = useState('all');

  const counts = useMemo(
    () =>
      Object.fromEntries(
        projectFilters.map((f) => [
          f.id,
          f.id === 'all' ? projects.length : projects.filter((p) => p.categories.includes(f.id)).length,
        ]),
      ),
    [],
  );

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter],
  );

  const activeLabel = projectFilters.find((f) => f.id === filter)?.label;

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="projects__top">
          <SectionHeader id="projects-title" title="Projects" />
          <ProjectFilter filters={projectFilters} counts={counts} active={filter} onChange={setFilter} />
        </div>

        <p className="visually-hidden" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'} in {activeLabel}
        </p>

        {/* All projects share one grid of equal-size cards */}
        <ul role="list" className="projects__grid" key={filter}>
          {visible.map((project, i) => (
            <li key={project.id}>
              <ProjectCard project={project} onOpen={onOpenProject} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
