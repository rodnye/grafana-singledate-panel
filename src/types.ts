export type Alignment = 'left' | 'center' | 'right';

export interface SingleDateOptions {
  /** Text shown before the date input. Empty hides the label. */
  label: string;
  /** Show the previous/next day buttons. */
  showNavigation: boolean;
  /** Show the "Hoy" button. */
  showToday: boolean;
  /** Prevent selecting days after today. */
  disableFuture: boolean;
  /** Horizontal placement of the controls inside the panel. */
  align: Alignment;
}
