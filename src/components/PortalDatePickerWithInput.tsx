import React, { useState } from 'react';
import { css } from '@emotion/css';
import { autoUpdate, flip, shift, useClick, useDismiss, useFloating, useInteractions } from '@floating-ui/react';
import { dateTime, GrafanaTheme2 } from '@grafana/data';
import { DatePicker, Input, Portal, useStyles2 } from '@grafana/ui';

type Props = {
  value?: Date;
  minDate?: Date;
  maxDate?: Date;
  onChange: (value: Date) => void;
  closeOnSelect?: boolean;
  placeholder?: string;
  width?: number;
  id?: string;
  'data-testid'?: string;
};

/**
 * Equivalent to `DatePickerWithInput` from `@grafana/ui`, but renders the calendar inside a `Portal`.
 *
 * The upstream component positions the calendar with `position: fixed` without leaving the panel's DOM.
 * Grafana's dashboard grid places panels with CSS transforms, which turns the panel into the containing
 * block of fixed elements, so the calendar ends up clipped by the panel's `overflow: hidden`.
 * Rendering it in a portal attached to the document body avoids that.
 */
export const PortalDatePickerWithInput = ({
  value,
  minDate,
  maxDate,
  onChange,
  closeOnSelect,
  placeholder = 'Date',
  ...rest
}: Props) => {
  const [open, setOpen] = useState(false);
  const styles = useStyles2(getStyles);

  const { context, refs, floatingStyles } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: 'bottom-start',
    strategy: 'fixed',
    middleware: [flip({ crossAxis: 'alignment', fallbackAxisSideDirection: 'end' }), shift()],
    whileElementsMounted: autoUpdate,
  });
  const { setReference, setFloating } = refs;
  const { getReferenceProps, getFloatingProps } = useInteractions([useDismiss(context), useClick(context)]);

  return (
    <>
      <Input
        ref={setReference}
        type="text"
        autoComplete="off"
        placeholder={placeholder}
        value={value ? dateTime(value).format('L') : ''}
        {...rest}
        {...getReferenceProps()}
      />
      {open && (
        <Portal>
          <div className={styles.popover} ref={setFloating} style={floatingStyles} {...getFloatingProps()}>
            <DatePicker
              isOpen
              value={value ?? new Date()}
              minDate={minDate}
              maxDate={maxDate}
              onChange={(date) => {
                onChange(date);
                if (closeOnSelect) {
                  setOpen(false);
                }
              }}
              onClose={() => setOpen(false)}
            />
          </div>
        </Portal>
      )}
    </>
  );
};

const getStyles = (theme: GrafanaTheme2) => ({
  popover: css({
    zIndex: theme.zIndex.tooltip,
  }),
});
