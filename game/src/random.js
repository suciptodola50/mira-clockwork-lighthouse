// Small deterministic seedable random source (mulberry32). The painted scenery
// (stars, grass tufts, stone speckles) is scattered with this so every load and
// every screenshot renders the exact same scene for a given seed.
export function createRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pre-scatter `count` points inside a rectangle, in a stable order. */
export function scatter(seed, count, x, y, w, h) {
  const next = createRandom(seed);
  const points = [];
  for (let i = 0; i < count; i += 1) {
    points.push({ x: x + next() * w, y: y + next() * h, r: 0.6 + next() * 1.7 });
  }
  return points;
}
