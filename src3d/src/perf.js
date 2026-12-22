// Keeping it smooth on a phone. If the picture can't keep up while things are moving, draw it at a slightly lower
// resolution. If that doesn't actually help (iPhones in Low Power Mode hold every app to 30 frames a second),
// go back to full sharpness and leave it alone.
export function governor(get, set, floor) {
  let gaps = [], before = 0, prev = 0, done = false, skip = 20;
  return {
    tick(gap, busy) {
      if (done) return;
      if (!busy || gap <= 0 || gap > 250) { skip = Math.max(skip, 3); return; }   // only frames that follow one another count
      if (skip > 0) { skip--; return; }
      gaps.push(gap); if (gaps.length < 40) return;
      const s = gaps.sort((a, b) => a - b), mid = s[20]; gaps = [];
      if (before) { if (mid > before * .88) { done = true; set(prev); return; } before = 0; }
      const now = get();
      if (mid > 21 && now > floor) { before = mid; prev = now; skip = 15; set(Math.max(floor, now * .82)); }
    },
  };
}
