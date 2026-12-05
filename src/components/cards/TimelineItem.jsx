const TimelineItem = ({ title, company, period, highlights, isLast = false }) => (
  <article data-timeline-item className="relative pl-8">
    {!isLast && (
      <span
        data-timeline-line
        className="absolute left-[5px] top-2.5 h-[calc(100%+1.5rem)] w-px origin-top bg-primary/20"
        aria-hidden="true"
      />
    )}
    <span
      className="absolute left-0 top-2 h-3 w-3 border-2 border-cobalt bg-paper transition-transform duration-200 hover:scale-125"
      aria-hidden="true"
    />

    <div className="pb-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl font-bold uppercase tracking-tight text-primary">
          {title}
        </h3>
        <time className="font-mono text-xs uppercase tracking-widest text-cobalt">
          {period}
        </time>
      </div>
      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-secondary">
        {company}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2" role="list">
        {highlights.map((item) => (
          <li
            key={item}
            className="border border-primary/15 bg-white/75 px-3 py-1.5 font-mono text-xs text-primary transition-colors hover:border-cobalt/50"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  </article>
);

export default TimelineItem;
