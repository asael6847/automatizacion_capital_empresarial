# 🎭 Horizonte QA Automation

Framework de automatización **E2E** con **Screenplay Pattern** (Serenity/JS +
Playwright + TypeScript estricto) para el sitio de
**[Capital Empresarial Horizonte](https://www.horizonteempresarial.com.mx/)**.

![Playwright](https://img.shields.io/badge/Playwright-1.49-2EAD33?logo=playwright&logoColor=white)
![Serenity/JS](https://img.shields.io/badge/Serenity%2FJS-3.x-26C281)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x%20strict-3178C6?logo=typescript&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![WCAG](https://img.shields.io/badge/a11y-WCAG%202.1%20AA-blueviolet)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

> Prueba técnica / portafolio para la vacante **QA Automation Selenium-Playwright**.
> **26 escenarios** verdes contra el sitio real (smoke · regresión · a11y · visual · SEO).

---

## ✨ Qué incluye

- **Screenplay Pattern estricto** (no Page Object Model): Actores, Abilities,
  Tasks, Interactions, Questions y UI modules.
- **5 suites con propósito**: Smoke, Regression, Accessibility (axe-core),
  Visual (snapshots) y SEO/Quality (meta tags + broken links).
- **Multi-browser**: chromium, firefox, webkit, mobile-chrome, mobile-safari.
- **Selectores reales** verificados en vivo (ver [`docs/site-map.md`](docs/site-map.md)).
- **CI/CD** con GitHub Actions (PR smoke, regresión nocturna, deploy del reporte).
- **Dockerizado** y reproducible.
- **Reporte Serenity BDD HTML** + adjuntos JSON de hallazgos.
- **TypeScript estricto**, ESLint + Prettier + Husky + lint-staged.

## 🚀 Quick start

```bash
# Requisitos: Node >= 20
npm install
npx playwright install --with-deps

# Suites
npm run test:smoke        # salud básica (rápido)
npm run test:regression   # filtros, formulario, privacidad
npm run test:a11y         # WCAG 2.1 AA (axe-core)
npm run test:visual       # snapshots (primera vez: --update-snapshots)
npm run test:seo          # meta tags + broken links
npm test                  # todo

# Un solo navegador
npm test -- --project=chromium

# Calidad de código
npm run typecheck && npm run lint && npm run format:check
```

> 🔧 La URL base es configurable: `BASE_URL=https://staging.example npm test`.

### Generar baselines visuales (primera vez)

```bash
npm run test:visual -- --project=chromium --update-snapshots
```

### Explorar el sitio (re-descubrir selectores)

```bash
npm run explore   # capturas + dump de selectores en reports/exploration/
```

## 🐳 Docker

```bash
docker compose run --rm smoke
docker compose run --rm regression
docker compose run --rm a11y
# Reportes en ./reports del host
```

## 🎭 ¿Por qué Screenplay y no Page Object Model?

El POM modela **páginas**; Screenplay modela **actores con objetivos**. El test
se lee como una historia de usuario y la lógica no se acopla a selectores:

```ts
await actor.attemptsTo(VisitTheHomepage(), FilterServicesBy('Reclutamiento de personal'));
await actor.attemptsTo(
    Ensure.that(VisibleServices.categories(), equals(['reclutamiento'])),
);
```

> Si un test contiene `page.click(...)` directo, **está mal hecho**: una regla de
> ESLint (`no-restricted-syntax`) lo bloquea fuera de la suite visual.

Comparativa completa y diagramas en [`docs/architecture.md`](docs/architecture.md).

```mermaid
flowchart LR
    Actor[🧑‍💼 Actor] -->|attemptsTo| Tasks
    Actor -->|asks / Ensure.that| Questions
    Tasks -->|compuestas de| Interactions
    Interactions -.usan.-> UI[UI modules - solo locators]
    Questions -.usan.-> UI
    Actor -->|whoCan| Abilities
    Abilities --> Playwright[(Playwright Page)]
```

## 📁 Estructura

```
src/
├── actors/        Cast (fábrica de actores con abilities)
├── abilities/     ManageNotifications (ability custom de ejemplo)
├── tasks/         navigation · contact · services · seo (acciones de negocio)
├── interactions/  ScrollUntilVisible · MockContactEndpoint (acciones atómicas)
├── questions/     PageMetadata · VisibleServices · ContactInfo · BrokenLinks · AccessibilityScan
├── ui/            MainMenu · HomePage · ServicesSection · ContactSection · Footer
├── data/          fixtures, contenido esperado, baseline de a11y
└── config/        environments · browsers
tests/             smoke · regression · accessibility · visual · seo
docs/              site-map · architecture · strategy
.github/workflows/ pr-smoke · nightly-regression · deploy-report
```

## 🧪 Escenarios cubiertos (26)

- **Smoke (8):** carga del home, título, logo, menú; navegación a secciones;
  emails, teléfonos y dirección de contacto.
- **Regression (8):** filtros de servicios (reclutamiento/psicométricas/
  socioeconómicos/todo), formulario (campos `required`, captura de datos, envío
  mockeado), aviso de privacidad (enlace + palabras clave legales).
- **Accessibility (2):** WCAG 2.1 AA con baseline de defectos conocidos + reporte
  por severidad.
- **Visual (3):** home above-the-fold, sección de servicios, sección de contacto.
- **SEO (3):** title + jerarquía h1, reporte de meta description/OG, broken links.

## 🔎 Hallazgos reales detectados

El framework documenta defectos reales del sitio (ver [`docs/site-map.md`](docs/site-map.md)):
meta description vacía, OG tags ausentes, doble `<h1>`, e imágenes sin `alt`
(crítico en axe-core). Se reportan como anotaciones/baseline, no como fallos
intermitentes — la suite alerta de **regresiones**, no de deuda preexistente.

## ⚙️ CI/CD

| Workflow                 | Trigger                  | Qué hace                                           |
| ------------------------ | ------------------------ | -------------------------------------------------- |
| `pr-smoke.yml`           | PR a `main`              | typecheck → lint → smoke (chromium); bloquea merge |
| `nightly-regression.yml` | cron 06:00 UTC + manual  | regresión + a11y + visual + seo, matriz 5 browsers |
| `deploy-report.yml`      | al terminar la regresión | publica el reporte Serenity en GitHub Pages        |

## 📐 Convenciones (no negociables)

1. Cero Page Objects clásicos; los UI modules solo agrupan locators.
2. Cero `page.*` directo en tests (lo refuerza ESLint).
3. Tests legibles como prosa en español.
4. TypeScript `strict`; sin `as any` sin justificar.
5. Sin esperas fijas (`Wait.until`, nunca `waitForTimeout`).
6. Datos aislados por test; `@tag` en cada escenario.

## 📚 Referencias

- [Screenplay Pattern (Serenity/JS)](https://serenity-js.org/handbook/design/screenplay-pattern/)
- [Playwright Test](https://playwright.dev/docs/intro)
- [`@serenity-js/playwright-test`](https://serenity-js.org/api/playwright-test/)
- [axe-core + Playwright](https://github.com/dequelabs/axe-core-npm)

---

_Generado para la vacante QA Automation Selenium/Playwright de Capital Empresarial Horizonte._
