import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { dateTime, PanelProps } from '@grafana/data';

import { SingleDateOptions } from '../types';
import { dayRange, shiftDay, todayKey } from '../utils/day';
import { SingleDatePanel } from './SingleDatePanel';

const TZ = 'America/Havana';

const options: SingleDateOptions = {
  label: 'Fecha',
  showNavigation: true,
  showToday: true,
  disableFuture: true,
  align: 'left',
};

function setup(day: string, overrides: Partial<SingleDateOptions> = {}) {
  const r = dayRange(day, TZ);
  const onChangeTimeRange = jest.fn();
  const props = {
    options: { ...options, ...overrides },
    timeRange: { from: dateTime(r.from), to: dateTime(r.to), raw: { from: dateTime(r.from), to: dateTime(r.to) } },
    timeZone: TZ,
    onChangeTimeRange,
    width: 600,
    height: 40,
  } as unknown as PanelProps<SingleDateOptions>;
  render(<SingleDatePanel {...props} />);
  return onChangeTimeRange;
}

describe('SingleDatePanel', () => {
  it('moves to the previous day', () => {
    const onChange = setup('2026-12-10');
    fireEvent.click(screen.getByLabelText('Día anterior'));
    expect(onChange).toHaveBeenCalledWith(dayRange('2026-12-09', TZ));
  });

  it('jumps to today', () => {
    const onChange = setup('2026-01-15');
    fireEvent.click(screen.getByText('Hoy'));
    expect(onChange).toHaveBeenCalledWith(dayRange(todayKey(TZ), TZ));
  });

  it('disables the next button on today when future dates are blocked', () => {
    setup(todayKey(TZ));
    expect(screen.getByLabelText('Día siguiente')).toBeDisabled();
  });

  it('allows the future when configured', () => {
    const today = todayKey(TZ);
    const onChange = setup(today, { disableFuture: false });
    fireEvent.click(screen.getByLabelText('Día siguiente'));
    expect(onChange).toHaveBeenCalledWith(dayRange(shiftDay(today, 1), TZ));
  });

  it('renders the calendar outside the panel so it is not clipped', () => {
    setup('2026-12-10');
    fireEvent.click(screen.getByTestId('single-date-input'));
    const calendar = screen.getByTestId('date-picker');
    expect(screen.getByTestId('single-date-panel')).not.toContainElement(calendar);
  });

  it('hides optional controls', () => {
    setup('2026-12-10', { showNavigation: false, showToday: false, label: '' });
    expect(screen.queryByText('Hoy')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Día anterior')).not.toBeInTheDocument();
    expect(screen.queryByText('Fecha')).not.toBeInTheDocument();
  });
});
