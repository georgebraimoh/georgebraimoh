const SkillCard = ({ index, title, summary, skills }) => (
  <article
    data-skill-card
    className="group flex h-full flex-col rounded-card-lg border border-white/15 bg-ink-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt-bright/60 sm:p-8"
  >
    <div>
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-cobalt-bright transition-colors group-hover:text-vermilion-soft">
          <span className="h-1.5 w-1.5 bg-vermilion" aria-hidden="true" />
          {index}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
          {skills.length} capabilities
        </span>
      </div>

      <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-tight text-paper">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted md:min-h-[2.75rem]">{summary}</p>
    </div>

    <ul className="mt-6 divide-y divide-white/10 border-t border-white/10" role="list">
      {skills.map((skill, idx) => (
        <li
          key={skill}
          className="flex items-center justify-between py-2.5 text-sm text-paper/90 transition-transform duration-200 group-hover:translate-x-0.5"
        >
          <span>{skill}</span>
          <span className="font-mono text-[11px] text-ink-muted">
            0{idx + 1}
          </span>
        </li>
      ))}
    </ul>
  </article>
);

export default SkillCard;
