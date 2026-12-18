import React from 'react';
import { css } from '@emotion/css';
import { GrafanaTheme2, getTimeZone, PanelProps } from '@grafana/data';
import { ButtonGroup, InlineField, ToolbarButton, useStyles2 } from '@grafana/ui';

import { SingleDateOptions } from '../types';
import { PortalDatePickerWithInput } from './PortalDatePickerWithInput';
import {
  DayKey,
  dayKeyAt,
  dayKeyToLocalDate,
  dayRange,
  localDateToDayKey,
  selectedDay,
  shiftDay,
  todayKey,
} from '../utils/day';

type Props = PanelProps<SingleDateOptions>;

const JUSTIFY = { left: 'flex-start', center: 'center', right: 'flex-end' } as const;

export const SingleDatePanel = ({ id, options, timeRange, timeZone, onChangeTimeRange, width, height }: Props) => {
  const styles = useStyles2(getStyles);
  const tz = getTimeZone({ timeZone });

  const current = selectedDay(timeRange, tz);
  const today = todayKey(tz);

  const select = (day: DayKey) => {
    if (options.disableFuture && day > today) {
      return;
    }
    onChangeTimeRange(dayRange(day, tz));
  };

  // Día mostrado: el del rango si es un día completo; si no, el día en que termina el rango del dashboard.
  const reference = current ?? dayKeyAt(timeRange.to, tz);
  const nextDisabled = options.disableFuture && shiftDay(reference, 1) > today;

  const picker = (
    <PortalDatePickerWithInput
      value={dayKeyToLocalDate(reference)}
      maxDate={options.disableFuture ? dayKeyToLocalDate(today) : undefined}
      onChange={(value) => select(localDateToDayKey(value))}
      closeOnSelect
      placeholder="Seleccionar fecha"
      width={18}
      id={`single-date-input-${id}`}
      data-testid="single-date-input"
    />
  );

  return (
    <div
      className={styles.wrapper}
      style={{ width, height, justifyContent: JUSTIFY[options.align] ?? JUSTIFY.left }}
      data-testid="single-date-panel"
    >
      <div className={styles.controls}>
        {options.label ? (
          <InlineField label={options.label} className={styles.field}>
            {picker}
          </InlineField>
        ) : (
          picker
        )}

        {(options.showNavigation || options.showToday) && (
          <ButtonGroup>
            {options.showNavigation && (
              <ToolbarButton
                variant="canvas"
                icon="angle-left"
                tooltip="Día anterior"
                aria-label="Día anterior"
                onClick={() => select(shiftDay(reference, -1))}
              />
            )}
            {options.showToday && (
              <ToolbarButton
                variant={current === today ? 'active' : 'canvas'}
                tooltip="Ir al día de hoy"
                onClick={() => select(today)}
              >
                Hoy
              </ToolbarButton>
            )}
            {options.showNavigation && (
              <ToolbarButton
                variant="canvas"
                icon="angle-right"
                tooltip="Día siguiente"
                aria-label="Día siguiente"
                disabled={nextDisabled}
                onClick={() => select(shiftDay(reference, 1))}
              />
            )}
          </ButtonGroup>
        )}
      </div>
    </div>
  );
};

const getStyles = (theme: GrafanaTheme2) => ({
  wrapper: css({
    display: 'flex',
    alignItems: 'center',
    overflow: 'visible',
  }),
  controls: css({
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing(1),
  }),
  field: css({
    margin: 0,
  }),
});
