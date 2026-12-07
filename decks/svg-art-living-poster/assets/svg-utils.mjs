export function stripGrainFromSvg(svg) {
  return svg.replace(/<rect[^>]*class="[^"]*art-grain[^"]*"[^>]*\/?>/gi, '');
}
