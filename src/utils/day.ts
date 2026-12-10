import { AbsoluteTimeRange, DateTime, dateTimeForTimeZone } from '@grafana/data';
import { TimeZone } from '@grafana/schema';

/** A calendar day expressed as `YYYY-MM-DD`, independent of any time zone. */
export type DayKey = string;

const DAY_FORMAT = 'YYYY-MM-DD';

const pad = (n: number) => String(n).padStart(2, '0');

/** Calendar day that `instant` falls on, seen from `timeZone`. */
export function dayKeyAt(instant: DateTime | number, timeZone: TimeZone): DayKey {
  return dateTimeForTimeZone(timeZone, instant.valueOf()).format(DAY_FORMAT);
}

/** Current calendar day in `timeZone`. */
export function todayKey(timeZone: TimeZone): DayKey {
  return dayKeyAt(Date.now(), timeZone);
}

/** Whole day in `timeZone`: from 00:00:00.000 to 23:59:59.999. */
export function dayRange(day: DayKey, timeZone: TimeZone): AbsoluteTimeRange {
  // startOf/endOf mutate the underlying moment, so build each bound separately.
  const from = dateTimeForTimeZone(timeZone, day, DAY_FORMAT).startOf('day');
  const to = dateTimeForTimeZone(timeZone, day, DAY_FORMAT).endOf('day');
  return { from: from.valueOf(), to: to.valueOf() };
}

/**
 * Day selected by the dashboard range when it covers exactly one whole day
 * (as produced by this panel or by `now/d`); otherwise `null`.
 */
export function selectedDay(range: { from: DateTime; to: DateTime }, timeZone: TimeZone): DayKey | null {
  const day = dayKeyAt(range.from, timeZone);
  const expected = dayRange(day, timeZone);
  const startsAtMidnight = range.from.valueOf() === expected.from;
  const endsSameDay = dayKeyAt(range.to, timeZone) === day && range.to.valueOf() >= expected.to - 1000;
  return startsAtMidnight && endsSameDay ? day : null;
}

/** Day `amount` days after `day` (negative to go back). */
export function shiftDay(day: DayKey, amount: number): DayKey {
  const [y, m, d] = day.split('-').map(Number);
  return localDateToDayKey(new Date(y, m - 1, d + amount));
}

/** Browser-local Date at midnight of `day`, as the calendar component expects. */
export function dayKeyToLocalDate(day: DayKey): Date {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Calendar day of a Date returned by the calendar component (browser-local). */
export function localDateToDayKey(date: Date): DayKey {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
