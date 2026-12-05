import { cx } from '../../lib/cx';

export default function PixelCharacter({ large = false }: { large?: boolean }) {
  return (
    <span className={cx('pixel-character', large && 'pixel-large')} aria-hidden="true">
      <svg viewBox="0 0 24 32" width="72" height="96" shapeRendering="crispEdges" fill="none">
        <path fill="#07110e" d="M6 2h12v2h2v10h-2v2H6v-2H4V4h2z" />
        <path fill="#d6a37b" d="M7 7h10v7h-2v3H9v-3H7z" />
        <path fill="#1c272a" d="M6 4h12v5h-3V7H9v2H6z" />
        <path fill="#111c22" d="M9 10h2v2H9zm5 0h2v2h-2z" />
        <path fill="#f2c7a5" d="M11 14h3v1h-3z" />
        <path fill="#314950" d="M6 17h12v11H6zM3 19h3v8H3zm15 0h3v8h-3z" />
        <path fill="#f3f8ed" d="M9 17h6v4h-2v6h-2v-6H9z" />
        <path fill="#a8ee73" d="M11 19h2v6h-2zM16 19h2v2h-2z" />
        <path fill="#d6a37b" d="M3 26h3v3H3zm15 0h3v3h-3z" />
        <g className="pixel-leg-left">
          <path fill="#24373c" d="M6 27h5v4H6z" />
          <path fill="#b8cfc5" d="M5 30h6v2H5z" />
        </g>
        <g className="pixel-leg-right">
          <path fill="#24373c" d="M13 27h5v4h-5z" />
          <path fill="#b8cfc5" d="M13 30h6v2h-6z" />
        </g>
      </svg>
    </span>
  );
}
