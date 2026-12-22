/**
 * Illustrative fuel-level signal for the homepage demo. It is generated, not real data.
 * The seed and threshold are chosen so the trade-off is genuine: a narrow window raises
 * false alerts, a medium one flags only the theft, and a wide one smooths the theft away.
 */

export const SAMPLE_COUNT = 180;
export const REFILLS = [62, 132];
export const THEFT = 100;
export const DEFAULT_WINDOW = 9;
export const MAX_WINDOW = 21;

const THEFT_STEPS = 3;
const LOOKBACK = 4;
const ALERT_DROP = 0.075;

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Steady drain with two refills, one theft, sensor noise and a few spikes. */
export function buildSignal() {
  const rand = seeded(14);
  const values: number[] = [];
  let level = 0.84;
  for (let i = 0; i < SAMPLE_COUNT; i += 1) {
    if (REFILLS.includes(i)) level = Math.min(0.95, level + 0.5);
    if (i >= THEFT && i < THEFT + THEFT_STEPS) level -= 0.065;
    level -= 0.0046 + rand() * 0.0016;
    let noise = (rand() + rand() + rand() - 1.5) * 0.03;
    if (rand() < 0.06) noise += (rand() < 0.5 ? -1 : 1) * (0.08 + rand() * 0.08);
    values.push(Math.min(1, Math.max(0.02, level + noise)));
  }
  return values;
}

export function movingAverage(values: number[], size: number) {
  const half = Math.floor(size / 2);
  return values.map((_, i) => {
    const from = Math.max(0, i - half);
    const to = Math.min(values.length - 1, i + half);
    let sum = 0;
    for (let j = from; j <= to; j += 1) sum += values[j];
    return sum / (to - from + 1);
  });
}

export type Alert = { index: number; isTheft: boolean };

/** Flags a sudden drop, merging consecutive readings of the same drop into one alert. */
export function findAlerts(smoothed: number[]): Alert[] {
  const alerts: Alert[] = [];
  let last = -Infinity;
  let theftFound = false;
  for (let i = LOOKBACK; i < smoothed.length; i += 1) {
    if (smoothed[i - LOOKBACK] - smoothed[i] <= ALERT_DROP) continue;
    if (i - last > LOOKBACK) {
      const isTheft: boolean = !theftFound && i >= THEFT - 8 && i <= THEFT + 12;
      theftFound ||= isTheft;
      alerts.push({ index: i, isTheft });
    }
    last = i;
  }
  return alerts;
}
