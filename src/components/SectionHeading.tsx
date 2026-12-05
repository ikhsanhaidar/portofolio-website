type Section = { number: string; label: string; title?: string; description?: string };

export default function SectionHeading({ section }: { section: Section }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span className="section-number">{section.number}</span>
        {section.label}
      </p>
      {section.title && <h2>{section.title}</h2>}
      {section.description && <p className="section-intro">{section.description}</p>}
    </div>
  );
}
