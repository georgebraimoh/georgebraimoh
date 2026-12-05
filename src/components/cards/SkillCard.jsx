const SkillCard = ({ title, skills }) => (
  <article className="rounded-card-lg border border-border bg-surface p-6">
    <h3 className="text-lg font-semibold text-primary">{title}</h3>
    <ul className="mt-4 flex flex-wrap gap-2" role="list">
      {skills.map((skill) => (
        <li
          key={skill}
          className="rounded-full border border-border bg-background px-3 py-1.5 text-sm font-medium text-secondary"
        >
          {skill}
        </li>
      ))}
    </ul>
  </article>
);

export default SkillCard;
