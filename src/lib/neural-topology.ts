// Shared projection for the still artwork and its moving strands. The
// centreline is a trefoil. Twist each strand around its local tangent.
export const turn = 2 * Math.PI;
function core(t: number) {
  const x = Math.sin(t) + 2 * Math.sin(2 * t);
  const y = Math.cos(t) - 2 * Math.cos(2 * t);
  const z = -1.15 * Math.sin(3 * t);
  return {
    x: x * 0.93 - y * 0.37,
    y: (x * 0.37 + y * 0.93) * 0.905 - z * 0.23,
    z: z * 0.97 + y * 0.22,
  };
}

export function filament(t: number, angle: number, spread = 1) {
  const c = core(t),
    p = core(t + 0.001);
  const dx = p.x - c.x,
    dy = p.y - c.y,
    dz = p.z - c.z;
  const norm = Math.hypot(dx, dy);
  const slope = dz / Math.hypot(norm, dz);
  const a = angle + t * 2;
  const r =
    (0.65 + 0.15 * Math.cos(3 * t - 0.4) + 0.06 * Math.sin(4 * a - t * 3)) *
    spread;
  const u = r * Math.cos(a),
    v = r * Math.sin(a);
  const x = c.x + (-dy * u - dx * v * slope) / norm;
  const y = c.y + (dx * u - dy * v * slope) / norm;
  const z = c.z + v * Math.sqrt(1 - slope * slope);
  return { x: 400 + 95 * x, y: 395 + 95 * y, z, light: Math.sin(a) };
}

export function signalPath(angle: number) {
  return Array.from({ length: 301 }, (_, i) => {
    const p = filament((turn * i) / 300, angle);
    return (i ? "L" : "M") + p.x.toFixed(2) + "," + p.y.toFixed(2);
  }).join("");
}
