import Icon, { type IconName } from './Icon';

type Section = { number: string; label: string; title?: string; description?: string };
const icons: Record<string, IconName> = {
  '01': 'briefcase',
  '02': 'user',
  '03': 'route',
  '04': 'graduation',
  '05': 'book',
};

export default function SectionHeading({ section }: { section: Section }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span className="section-icon">
          <Icon name={icons[section.number] || 'mail'} size={20} />
        </span>
        <span className="section-number">{section.number}</span>
        {section.label}
      </p>
      {section.title && <h2>{section.title}</h2>}
      {section.description && <p className="section-intro">{section.description}</p>}
    </div>
  );
}
