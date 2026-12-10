# gemellux-singledate-panel

Plugin de panel para Grafana (≥ 13.2) que fija el rango de tiempo del dashboard a un único día.
La documentación de uso está en [src/README.md](./src/README.md).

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
