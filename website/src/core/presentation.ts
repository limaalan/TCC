export const svgX = (position: number): number => 32 + position * 636;
export const seconds = (time: number): string => (time / 1000).toFixed(3).replace('.', ',') + ' s';
export const percentage = (position: number): string => Math.round(position * 100) + '%';
export function sourceUrl(path: string): string {
  let route = 'tree';
  if (/\.[^/]+$/.test(path)) route = 'blob';
  return `https://github.com/limaalan/TCC/${route}/doc-site/${path}`;
}
export function hitLabel(hit: boolean): string {
  if (hit) return 'Acerto nesta simulação';
  return 'Fora do alvo nesta simulação';
}
