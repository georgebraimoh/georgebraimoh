const SectionHeading = ({ title, titleId, align = 'left' }) => (
  <div className={`mb-10 sm:mb-12 ${align === 'center' ? 'text-center' : ''}`}>
    <h2 id={titleId} className="text-section-title text-primary">
      {title}
    </h2>
  </div>
);

export default SectionHeading;
