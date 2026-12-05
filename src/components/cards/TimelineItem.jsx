const TimelineItem = ({ title, company, period, highlights, isLast = false }) => (
  <article className="relative pl-7">
    {!isLast && (
      <span
        className="absolute left-[5px] top-2 h-[calc(100%+2rem)] w-px bg-border"
        aria-hidden="true"
      />
    )}
    <span
      className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-white"
      aria-hidden="true"
    />

    <div className="pb-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold text-primary">{title}</h3>
        <time className="text-xs font-medium text-secondary">{period}</time>
      </div>
      <p className="text-sm text-secondary">{company}</p>

      <ul className="mt-3 flex flex-wrap gap-2" role="list">
        {highlights.map((item) => (
          <li
            key={item}
            className="rounded-md border border-border bg-white px-2.5 py-1 text-xs text-secondary"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  </article>
);

export default TimelineItem;
