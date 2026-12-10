# Single Date Picker (`rodnye-singledate-panel`)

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

## Releases

El workflow [`release.yml`](./.github/workflows/release.yml) compila el plugin y publica el contenido de `dist/` como
release al empujar un tag de versión:

```bash
git tag v1.0.1
git push origin v1.0.1
```

La versión del tag se aplica al `package.json` y al `plugin.json` del build. La release incluye
`rodnye-singledate-panel-<versión>.zip` (con la carpeta `rodnye-singledate-panel/` dentro) y su `.sha256`.

## Instalación desde una release

```bash
gh release download v2.0.0 -R rodnye/grafana-singledate-plugin -p '*.zip'
unzip rodnye-singledate-panel-2.0.0.zip -d /var/lib/grafana/plugins/
```

El plugin no está firmado: habilítalo con
`GF_PLUGINS_ALLOW_LOADING_UNSIGNED_PLUGINS=rodnye-singledate-panel` y reinicia Grafana.
