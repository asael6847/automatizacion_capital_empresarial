# 🎯 Estrategia de testing

## Objetivo

Validar de forma automatizada, mantenible y trazable el sitio corporativo de
**Capital Empresarial Horizonte**, cubriendo funcionalidad, accesibilidad,
calidad visual y SEO, con feedback rápido en PRs y cobertura amplia en regresión.

## Pirámide y alcance

Al ser un sitio de terceros (sin acceso al backend), la estrategia es **E2E de
caja negra** sobre el sitio en vivo, organizada por _suites con propósito_:

| Suite             | Propósito                                | Cuándo corre        | Tags          |
| ----------------- | ---------------------------------------- | ------------------- | ------------- |
| **Smoke**         | Salud básica: home, navegación, contacto | En cada PR (<3 min) | `@smoke`      |
| **Regression**    | Filtros, formulario, aviso de privacidad | Nightly + manual    | `@regression` |
| **Accessibility** | WCAG 2.1 A/AA con axe-core               | Nightly             | `@a11y`       |
| **Visual**        | Snapshots deterministas (1280×720, 0.2%) | Nightly (chromium)  | `@visual`     |
| **SEO/Quality**   | Meta tags, jerarquía h1, broken links    | Nightly             | `@seo`        |

`@critical` marca los escenarios que jamás deben romperse (gate de release).

## Matriz de navegadores

`chromium`, `firefox`, `webkit`, `mobile-chrome` (Pixel 5), `mobile-safari`
(iPhone 13). Smoke corre en chromium (velocidad); la regresión nocturna recorre
los 5 proyectos en paralelo (matriz de GitHub Actions).

## Manejo de un sitio que cambia y que no controlamos

- **Exploración previa** (`npm run explore`) y `docs/site-map.md` como fuente de
  verdad de selectores.
- **Datos esperados centralizados** en `src/data/expected-content.ts`.
- **Reintentos** `2` en CI / `0` en local; `trace on-first-retry`,
  `video retain-on-failure`, `screenshot only-on-failure`.
- **Sin efectos secundarios:** el envío del formulario se **mockea**
  (`sendemail.php`) para no enviar correos reales.

## Gestión de hallazgos reales (defectos del sitio)

El framework **detecta y reporta** defectos reales sin volverse rojo de forma
permanente por problemas preexistentes:

- **Accesibilidad:** baseline de violaciones críticas conocidas
  (`src/data/a11y-baseline.ts`). Falla solo ante **regresiones nuevas**; adjunta
  el reporte completo por severidad.
- **SEO:** meta description vacía, OG ausentes y doble `<h1>` se reportan como
  anotaciones JSON adjuntas (oportunidades de mejora), no como fallos.

Esto refleja una práctica profesional: la suite es un **sistema de alerta de
regresiones**, y a la vez un **inventario vivo de deuda de calidad**.

## Criterios de "verde"

- Smoke: 100% verde es bloqueante para merge.
- Regression/A11y/SEO: verde = sin regresiones respecto a la baseline conocida.
- Visual: diferencias > 0.2% de píxeles fallan (requiere revisión humana del diff).

## Reporting

- **Serenity BDD HTML** como reporte principal (narrativa por actor/escenario),
  publicado en GitHub Pages tras la regresión.
- HTML nativo de Playwright + `line` en consola como respaldo.
- Adjuntos JSON (a11y, SEO, broken links) para trazabilidad de hallazgos.

## Próximos pasos sugeridos

- Cobertura por sección adicional (mapa, quiénes somos) si el negocio lo prioriza.
- Pruebas de rendimiento (Lighthouse CI) como suite separada.
- Contract/visual testing por breakpoint móvil.
- Integrar los hallazgos SEO/A11y a un tablero (p. ej. en cada PR).
