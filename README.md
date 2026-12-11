# Single Date Picker (`rodnye-singledate-panel`)

Plugin de panel para Grafana (≥ 12) que fija el rango de tiempo del dashboard a un único día.
La documentación de uso está en [src/README.md](./src/README.md).

|                                                                  |                                                                  |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| ![Single Date Picker en tema claro](./docs/screenshot-light.png) | ![Single Date Picker en tema oscuro](./docs/screenshot-dark.png) |

## Instalación

Elige uno de los metodos de instalación que aparecen a continuación

### Con `grafana.ini`

```ini
[plugins]
allow_loading_unsigned_plugins = rodnye-singledate-panel
preinstall_sync = rodnye-singledate-panel@1.2.0@https://github.com/rodnye/grafana-singledate-panel/releases/download/v1.2.0/rodnye-singledate-panel-1.2.0.zip
```

Con Docker Compose, monta el archivo sobre la configuración de la imagen:

```yaml
services:
  grafana:
    image: grafana/grafana:latest
    volumes:
      - ./config/grafana.ini:/etc/grafana/grafana.ini:ro
```

### Con variables de entorno

```yaml
services:
  grafana:
    image: grafana/grafana:latest
    environment:
      GF_PLUGINS_ALLOW_LOADING_UNSIGNED_PLUGINS: rodnye-singledate-panel
      GF_PLUGINS_PREINSTALL_SYNC: rodnye-singledate-panel@1.2.0@https://github.com/rodnye/grafana-singledate-panel/releases/download/v1.2.0/rodnye-singledate-panel-1.2.0.zip
```

Las variables `GF_*` tienen prioridad sobre `grafana.ini`.

### Manual (zip)

```bash
VERSION=1.2.0
curl -fLO "https://github.com/rodnye/grafana-singledate-panel/releases/download/v${VERSION}/rodnye-singledate-panel-${VERSION}.zip"
unzip "rodnye-singledate-panel-${VERSION}.zip" -d /var/lib/grafana/plugins/
```

Después habilita el plugin con `allow_loading_unsigned_plugins = rodnye-singledate-panel` en `grafana.ini` (o
`GF_PLUGINS_ALLOW_LOADING_UNSIGNED_PLUGINS=rodnye-singledate-panel`) y reinicia Grafana.

## Desarrollo

Requiere Node.js 24 (`.nvmrc`) y Docker.

```bash
npm install
npm run dev          # build en modo watch
npm run server       # Grafana de desarrollo en http://localhost:3000 con un dashboard de prueba
```

## Verificación

```bash
npm run typecheck
npm run lint
npm run test:ci      # tests unitarios (Jest)
npm run build        # build de producción en dist/
npm run e2e          # tests e2e (Playwright), con `npm run server` corriendo
```

> Cualquier cambio en `src/plugin.json` requiere reiniciar Grafana.
