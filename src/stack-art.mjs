// One plate per delivery stage, painted from the base upwards.
export function stackDrawing() {
  const plates = [
    [85, '#294549'], [54, '#31534f'], [23, '#396158'], [-8, '#477567']
  ];
  const layers = plates.map(([y, fill], index) => `
    <g transform="translate(0 ${y})"><g class="workflow-layer stage-${index + 1}">
      <path fill="#213538" stroke="#68a9a1" d="m32 92 116-62 126 55v10l-116 65L32 102z"/>
      <path fill="${fill}" stroke="#96e8cc" d="m32 92 116-62 126 55-116 65z"/>
      <path fill="none" stroke="#c9ffe3" d="m72 90 38-20 33 14 30-16m-70 37 28-15 30 13 40-21m-74 34 30-16 20 9 36-19"/>
      ${index === 3 ? '<path fill="#b2f3bf" d="m115 89 32-17 37 16-33 18z"/><path fill="none" stroke="#183d36" stroke-width="2" d="m135 85-6 3 8 4m23-6 7 3-7 4m-7-12-7 15"/>' : ''}
    </g></g>`);
  return `<svg class="stack-art" viewBox="0 0 310 255" aria-hidden="true"><path fill="none" opacity=".4" stroke="#609c93" stroke-dasharray="3 5" d="M32 52v125M274 52v125M158 115v125"/>${layers.join('')}</svg>`;
}
