import { brandMark } from '../lib/brand-mark';

/** Monogram MiH: huruf memakai currentColor, titik i memakai --accent-text. */
export default function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${brandMark.width} ${brandMark.height}`}
      aria-hidden="true"
      focusable="false"
      strokeWidth={brandMark.stroke}
      strokeLinejoin="round"
    >
      <g fill="currentColor" stroke="currentColor">
        {brandMark.letters.map(d => (
          <path key={d} d={d} />
        ))}
      </g>
      <path className="brand-mark-dot" d={brandMark.dot} />
    </svg>
  );
}
