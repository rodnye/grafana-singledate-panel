# Single Date Picker

Panel de Grafana que reemplaza el selector de rango de tiempo por un selector de **un solo día**.
Al elegir una fecha, el rango del dashboard pasa a ser ese día completo (`00:00:00.000` – `23:59:59.999`)
en la zona horaria del dashboard.

Usa componentes nativos de `@grafana/ui` (`DatePickerWithInput`, `InlineField`, `ButtonGroup`, `ToolbarButton`),
por lo que respeta el tema claro/oscuro y el estilo de Grafana.

## Opciones

| Opción                           | Por defecto | Descripción                                              |
| -------------------------------- | ----------- | -------------------------------------------------------- |
| Etiqueta                         | `Fecha`     | Texto a la izquierda del selector. Vacío = sin etiqueta. |
| Botones día anterior / siguiente | sí          | Navegación de a un día.                                  |
| Botón "Hoy"                      | sí          | Salta al día actual.                                     |
| Bloquear fechas futuras          | sí          | Impide elegir días posteriores a hoy.                    |
| Alineación                       | Izquierda   | Posición de los controles dentro del panel.              |

## Uso recomendado

- Panel transparente y sin título, en una fila de altura 2 en la parte superior del dashboard.
- Rango por defecto del dashboard `now/d` → `now/d` (hoy) y selector de tiempo nativo oculto.
- Si el rango actual no es un día completo (p. ej. se cambió desde la URL), el campo aparece vacío.
