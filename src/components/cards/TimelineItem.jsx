const TimelineItem = ({ index, title, company, period, highlights }) => (
  <article
    data-timeline-item
    className="group grid gap-2 py-4 transition-colors duration-200 hover:bg-paper-light/70 sm:grid-cols-12 sm:items-start sm:gap-6 sm:py-5"
  >
    <div className="sm:col-span-5 sm:pt-0.5">
      <div className="flex flex-wrap items-center gap-2">
        {index && (
          <span className="font-mono text-[11px] font-semibold text-vermilion">
            {index}
          </span>
        )}
        <time className="font-mono text-[11px] font-medium uppercase tracking-widest text-cobalt">
          {period}
        </time>
      </div>
      <p className="mt-1 font-mono text-xs text-secondary">{company}</p>
    </div>

    <div className="sm:col-span-7">
      <h3 className="font-display text-lg font-bold uppercase tracking-tight text-primary transition-colors group-hover:text-cobalt sm:text-xl">
        {title}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-secondary">
        {highlights.join(' · ')}
      </p>
    </div>
  </article>
);

export default TimelineItem;
