export default function ProjectFilter({ filters, counts, active, onChange }) {
  return (
    <div className="project-filter" role="group" aria-label="Filter projects by category">
      {filters.map((f) => (
        <button
          key={f.id}
          type="button"
          className={`project-filter__btn ${active === f.id ? 'is-active' : ''}`}
          aria-pressed={active === f.id}
          onClick={() => onChange(f.id)}
        >
          {f.label}
          <span className="project-filter__count mono" aria-hidden="true">
            {counts[f.id]}
          </span>
        </button>
      ))}
    </div>
  );
}
