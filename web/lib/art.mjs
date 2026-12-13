// A trefoil drawn as three interwoven bundles of filaments.
export function strands() {
  const layers = [];
  for (let k = 0; k < 6; k++) {
    const start = ((k - 0.5) * Math.PI) / 3;
    const lines = [];
    for (let n = 0; n < 63; n++) {
      const a = n / 62;
      let d = "";
      for (let j = 0; j <= 90; j++) {
        const t = start + (j * Math.PI) / 270;
        const radius = 77 + 32 * Math.sin(t * 3 + 0.6 + a * 2) + a * 47;
        const x = 300 + radius * (Math.sin(t) + 2 * Math.sin(2 * t));
        const y = 243 + radius * (Math.cos(t) - 2 * Math.cos(2 * t)) * 0.79;
        d += (j ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      }
      lines.push(
        `<path d="${d}" stroke="url(#ink)" opacity="${0.57 + 0.42 * Math.sin(a * 3)}"/>`,
      );
    }
    layers.push(lines.join(""));
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" class="knot" viewBox="-110 -85 820 705" aria-hidden="true" fill="none" stroke-width="1.6">
 <defs><linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="490" y2="530"><stop stop-color="#113a6f"/><stop offset=".34" stop-color="#245ae7"/><stop offset=".63" stop-color="#009bad"/><stop offset="1" stop-color="#00b887"/></linearGradient></defs>
 <g transform="rotate(-18 300 243)">${layers.join("")}</g></svg>`;
}
export function motif(i) {
  let lines = "";
  for (let n = 0; n < 36; n++) {
    let d = "";
    for (let j = 0; j <= 80; j++) {
      const x = j * 4,
        t = x / 40,
        f = n / 35;
      const y = [
        75 + 32 * Math.sin(t + f * 3) + 23 * Math.cos(2 * t) + f * 44,
        10 + 90 * f + 42 * Math.sin(t * 0.92 + 2 * f),
        35 + 70 * f + 32 * Math.cos(t + 2 * f) * Math.cos(2 * t),
        75 + 50 * Math.cos(t / 2 + f * 4) + 19 * Math.sin(t * 1.6 + f * 2),
      ][i];
      d += (j ? "L" : "M") + x + " " + y.toFixed(1);
    }
    lines += `<path d="${d}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 144" fill="none" stroke="currentColor" stroke-width=".95" aria-hidden="true">${lines}</svg>`;
}
export function wave() {
  let lines = "";
  for (let i = 0; i < 64; i++) {
    const t = i / 63;
    lines += `<path d="M-20 ${215 - 150 * t} C140 ${45 + 350 * t} 190 ${395 - 300 * t} 360 ${158 + 46 * t} S565 ${-89 + 440 * t} 810 ${175 - 181 * t}" stroke="hsl(${163 + t * 62} 93% 65%)"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" class="wave" viewBox="0 0 760 330" fill="none" stroke-width="1" preserveAspectRatio="none">${lines}</svg>`;
}
