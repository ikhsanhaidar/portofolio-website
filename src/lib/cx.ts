/** Padanan class:list Astro: gabungkan nama class yang truthy. */
export function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ');
}
