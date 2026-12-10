import { PanelPlugin } from '@grafana/data';

import { SingleDatePanel } from './components/SingleDatePanel';
import { SingleDateOptions } from './types';

export const plugin = new PanelPlugin<SingleDateOptions>(SingleDatePanel).setNoPadding().setPanelOptions((builder) =>
  builder
    .addTextInput({
      path: 'label',
      name: 'Etiqueta',
      description: 'Texto a la izquierda del selector. Déjalo vacío para ocultarlo.',
      defaultValue: 'Fecha',
    })
    .addBooleanSwitch({
      path: 'showNavigation',
      name: 'Botones día anterior / siguiente',
      defaultValue: true,
    })
    .addBooleanSwitch({
      path: 'showToday',
      name: 'Botón "Hoy"',
      defaultValue: true,
    })
    .addBooleanSwitch({
      path: 'disableFuture',
      name: 'Bloquear fechas futuras',
      defaultValue: true,
    })
    .addRadio({
      path: 'align',
      name: 'Alineación',
      defaultValue: 'left',
      settings: {
        options: [
          { value: 'left', label: 'Izquierda' },
          { value: 'center', label: 'Centro' },
          { value: 'right', label: 'Derecha' },
        ],
      },
    })
);
