/**
 * Monogram "MiH" milik pemilik situs, digambar ulang sebagai vektor dari inputs/logo-mih-original.png.
 * Dipakai header, fallback potret, favicon, ikon Apple, dan gambar pratinjau sosial.
 * Sudut kemiringan 30°; sudut tumpul didapat dari stroke berwarna sama dengan isian.
 */
export const brandMark = {
  width: 1150,
  height: 726,
  stroke: 16,
  letters: [
    'M8 166 225 291 517 122V270L225 437 158 399V706L8 620Z',
    'M356 424 517 331V711L356 618Z',
    'M580 256 720 174V636L580 718Z',
    'M773 479 994 351V252L1142 167V622L994 707V486L773 604Z',
  ],
  dot: 'M578 90 720 8V106L578 188Z',
} as const;

/** SVG mandiri (tanpa CSS) untuk favicon, ikon, dan gambar sosial. */
export function brandMarkSvg({
  ink,
  accent,
  x = 0,
  y = 0,
  width = brandMark.width,
}: {
  ink: string;
  accent: string;
  x?: number;
  y?: number;
  width?: number;
}): string {
  const scale = width / brandMark.width;
  const shape = (d: string, color: string) =>
    `<path d="${d}" fill="${color}" stroke="${color}" stroke-width="${brandMark.stroke}" stroke-linejoin="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${scale})">${brandMark.letters
    .map(d => shape(d, ink))
    .join('')}${shape(brandMark.dot, accent)}</g>`;
}
