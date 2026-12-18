import { expect, test } from 'vite-plus/test';
import { odometer } from './odometer';

// Read the wheel's progress and time at each stop in the CSS linear() curve.
function stops(flow) {
  return flow.spinTiming.easing
    .slice('linear('.length, -1)
    .split(',')
    .map((stop) => stop.split(' ').map(parseFloat));
}

test('10k to 44k advances the tens wheel only when the ones wheel rolls over', () => {
  const flow = {};
  odometer.onUpdate({ value: 44 }, { value: 10 }, flow);

  expect(odometer.getDelta(4, 1, { flow, pos: 1 })).toBe(3);
  const tens = stops(flow);
  expect(odometer.getDelta(4, 0, { flow, pos: 0 })).toBe(34);
  const ones = stops(flow);

  expect(ones).toHaveLength(35);
  for (const [i, [progress, time]] of ones.entries()) {
    expect(progress * 34).toBeCloseTo(i);
    expect(tens[i]).toEqual([Math.floor(i / 10) / 3, time]);
  }
});

test('keeps the tens wheel still when the ones wheel never rolls over', () => {
  const flow = {};
  odometer.onUpdate({ value: 44 }, { value: 42 }, flow);
  expect(odometer.getDelta(4, 4, { flow, pos: 1 })).toBe(0);
});

test('counts full revolutions independently for each counter', () => {
  const first = {};
  const second = {};
  odometer.onUpdate({ value: 40 }, { value: 10 }, first);
  odometer.onUpdate({ value: 42 }, { value: 39 }, second);
  expect(odometer.getDelta(0, 0, { flow: first, pos: 0 })).toBe(30);
  expect(odometer.getDelta(2, 9, { flow: second, pos: 0 })).toBe(3);
});
