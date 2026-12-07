export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading" data-reveal>
      <span className="section-heading__eyebrow">{eyebrow}</span>
      <h2 className="section-heading__title">{title}</h2>
      {description && <p className="section-heading__desc">{description}</p>}
    </div>
  );
}
