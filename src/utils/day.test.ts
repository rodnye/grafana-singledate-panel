import { dateTime } from '@grafana/data';

import { dayKeyToLocalDate, dayRange, localDateToDayKey, selectedDay, shiftDay } from './day';

const range = (from: number, to: number) => ({ from: dateTime(from), to: dateTime(to) });

describe('dayRange', () => {
  it('covers the whole day in UTC', () => {
    expect(dayRange('2026-12-10', 'utc')).toEqual({
      from: Date.UTC(2026, 11, 10, 0, 0, 0, 0),
      to: Date.UTC(2026, 11, 10, 23, 59, 59, 999),
    });
  });

  it('covers the whole day in the dashboard time zone', () => {
    // Havana is UTC-5 in December.
    expect(dayRange('2026-12-10', 'America/Havana')).toEqual({
      from: Date.UTC(2026, 11, 10, 5, 0, 0, 0),
      to: Date.UTC(2026, 11, 11, 4, 59, 59, 999),
    });
  });

  it('handles DST changes (Havana, March 2026)', () => {
    const { from, to } = dayRange('2026-03-08', 'America/Havana');
    expect(to - from).toBe(23 * 3600 * 1000 - 1);
  });
});

describe('selectedDay', () => {
  it('recognises a range produced by dayRange', () => {
    const r = dayRange('2026-12-10', 'America/Havana');
    expect(selectedDay(range(r.from, r.to), 'America/Havana')).toBe('2026-12-10');
  });

  it('accepts a range ending at 23:59:59.000', () => {
    const r = dayRange('2026-12-10', 'utc');
    expect(selectedDay(range(r.from, r.to - 999), 'utc')).toBe('2026-12-10');
  });

  it('returns null for multi-day ranges', () => {
    const r = dayRange('2026-12-10', 'utc');
    expect(selectedDay(range(r.from - 86400000, r.to), 'utc')).toBeNull();
  });

  it('returns null when the range does not start at midnight', () => {
    const r = dayRange('2026-12-10', 'utc');
    expect(selectedDay(range(r.from + 3600000, r.to), 'utc')).toBeNull();
  });

  it('evaluates the day in the given time zone', () => {
    const r = dayRange('2026-12-10', 'America/Havana');
    expect(selectedDay(range(r.from, r.to), 'utc')).toBeNull();
  });
});

describe('day helpers', () => {
  it('shifts across month and year boundaries', () => {
    expect(shiftDay('2026-12-31', 1)).toBe('2027-01-01');
    expect(shiftDay('2026-03-01', -1)).toBe('2026-02-28');
  });

  it('round-trips through the calendar Date', () => {
    expect(localDateToDayKey(dayKeyToLocalDate('2026-07-04'))).toBe('2026-07-04');
  });
});
