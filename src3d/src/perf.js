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

// While you're only reading, nothing says "this is slow" (the governor needs movement), yet that's when a phone slowly heats up and
// is held back. So every few drawings, see how late the next screen refresh comes. Late again and again: a level up (draw less),
// and back down after a good while of being on time. A refresh in Low Power Mode is 33 ms, which is fine.
export function strain() {
  let late = [], good = 0;
  return {
    level: 0, n: 0,
    note(ms) {
      if (!(ms > 0) || ms > 1500) return; late.push(ms); if (late.length < 9) return;
      const mid = late.sort((a, b) => a - b)[4]; late = [];
      if (mid > 45) { good = 0; this.level = Math.min(2, this.level + 1); } else if (mid < 36 && ++good >= 12) { good = 0; this.level = Math.max(0, this.level - 1); }
    },
  };
}
// One drawing now and then instead of a steady stream: sleeps on a timer in between, so the phone's processor can too. `poke` wakes it at once
export function pacer(draw) {
  let raf = 0, tm = 0;
  const P = {
    next(ms) { P.stop(); if (ms > 34) tm = setTimeout(() => { tm = 0; raf = requestAnimationFrame(draw); }, ms - 12); else raf = requestAnimationFrame(draw); },
    stop() { if (raf) cancelAnimationFrame(raf); if (tm) clearTimeout(tm); raf = tm = 0; },
    poke() { if (tm) P.next(0); },
    get on() { return !!(raf || tm); },
  };
  return P;
}
