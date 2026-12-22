import { DEFAULT_WINDOW, MAX_WINDOW, buildSignal, findAlerts, movingAverage } from "./fuel-signal";

function run(size: number) {
  const alerts = findAlerts(movingAverage(buildSignal(), size));
  return { falseAlarms: alerts.filter(({ isTheft }) => !isTheft).length, caught: alerts.some(({ isTheft }) => isTheft) };
}

describe("fuel signal demo", () => {
  it("raises false alarms without smoothing", () => {
    expect(run(1)).toEqual({ falseAlarms: 7, caught: true });
  });

  it("flags only the theft at the default window", () => {
    expect(run(DEFAULT_WINDOW)).toEqual({ falseAlarms: 0, caught: true });
  });

  it("misses the theft when the window is too wide", () => {
    expect(run(MAX_WINDOW)).toEqual({ falseAlarms: 0, caught: false });
  });

  it("never adds false alarms as the window grows", () => {
    const counts: number[] = [];
    for (let size = 1; size <= MAX_WINDOW; size += 2) counts.push(run(size).falseAlarms);
    expect(counts).toEqual([...counts].sort((a, b) => b - a));
  });
});
