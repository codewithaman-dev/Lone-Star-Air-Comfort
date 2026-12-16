import './SectionHeading.css';

export default function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = 'center',
  isVisible = true,
}) {
  return (
    <div
      className={`section-heading section-heading--${align} reveal ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {eyebrow && <p className="section-heading__eyebrow">{eyebrow}</p>}
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </div>
  );
}
