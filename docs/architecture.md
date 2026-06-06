# 🏛️ Arquitectura — Screenplay Pattern

## Por qué Screenplay y no Page Object Model

El **Page Object Model (POM)** modela _páginas_; el **Screenplay Pattern** modela
_actores que persiguen objetivos_. La diferencia importa cuando la suite crece:

| Problema típico del POM                      | Cómo lo resuelve Screenplay                          |
| -------------------------------------------- | ---------------------------------------------------- |
| Page Objects "Dios" con cientos de métodos   | Responsabilidades partidas en Tasks / Questions / UI |
| Herencia frágil entre páginas                | Composición de Tasks reutilizables                   |
| Mezcla de aserciones y acciones en la página | Questions (consultar) ≠ Interactions (actuar)        |
| Tests acoplados a selectores                 | Selectores aislados en `src/ui/`, sin lógica         |
| Difícil leer la intención del test           | El test se lee como una historia de usuario          |

**SOLID aplicado:** cada Task/Question/Interaction tiene una sola
responsabilidad (SRP), se compone sin modificar (OCP) y el actor depende de
_abilities_ abstractas (DIP), no de Playwright directamente.

## Los cinco bloques (con ejemplos del proyecto)

```mermaid
flowchart TD
    A[Actor: Camila] -->|tiene| AB[Abilities]
    AB --> BTW[BrowseTheWebWithPlaywright]
    AB --> TN[TakeNotes]
    AB --> API[CallAnApi]
    AB --> MN[ManageNotifications - custom]

    A -->|attemptsTo| T[Tasks - intención de negocio]
    T --> T1[VisitTheHomepage]
    T --> T2[NavigateToSection]
    T --> T3[FilterServicesBy]
    T --> T4[SubmitContactForm]

    T -->|se componen de| I[Interactions - acciones atómicas]
    I --> I1[Click.on]
    I --> I2[Enter.theValue.into]
    I --> I3[Scroll.to]
    I --> I4[ScrollUntilVisible - custom]

    A -->|asks / Ensure.that| Q[Questions - estado del sistema]
    Q --> Q1[VisibleServices]
    Q --> Q2[ContactInfo]
    Q --> Q3[PageMetadata]
    Q --> Q4[BrokenLinks]
    Q --> Q5[AccessibilityScan]

    I -.usan.-> UI[UI modules - solo locators]
    Q -.usan.-> UI
    UI --> UI1[MainMenu]
    UI --> UI2[ServicesSection]
    UI --> UI3[ContactSection]
    UI --> UI4[Footer]
```

| Bloque          | Responsabilidad                      | Carpeta             |
| --------------- | ------------------------------------ | ------------------- |
| **Actor**       | Ejecuta el escenario (`Camila`)      | `src/actors/`       |
| **Ability**     | Capacidad técnica del actor          | `src/abilities/`    |
| **Task**        | Acción de negocio de alto nivel      | `src/tasks/`        |
| **Interaction** | Acción atómica de UI                 | `src/interactions/` |
| **Question**    | Pregunta sobre el estado del sistema | `src/questions/`    |
| **UI module**   | Locators semánticos (sin lógica)     | `src/ui/`           |

## Flujo de un test (secuencia)

```mermaid
sequenceDiagram
    participant Test as homepage.spec.ts
    participant Actor as Camila
    participant Task as VisitTheHomepage
    participant Ability as BrowseTheWebWithPlaywright
    participant PW as Playwright Page

    Test->>Actor: attemptsTo(VisitTheHomepage())
    Actor->>Task: performAs(actor)
    Task->>Ability: Navigate.to('/')
    Ability->>PW: page.goto(baseURL)
    Task->>Ability: Wait.until(navbar, isVisible())
    Ability->>PW: locator('#navbar').isVisible()
    Test->>Actor: Ensure.that(Title, includes('Horizonte'))
    Actor->>Ability: page.title()
    Ability-->>Test: ✓ / AssertionError
```

## Configuración de actores (Cast)

El fixture `actors` (en `serenity.config.ts` → `src/actors/Actors.ts`) entrega a
cada actor sus abilities por test, usando la `page` que Playwright Test gestiona:

```ts
Cast.where((actor) =>
    actor.whoCan(
        BrowseTheWebWithPlaywright.usingPage(page),
        TakeNotes.usingAnEmptyNotepad<HorizonteNotes>(),
        CallAnApi.at(baseURL),
        ManageNotifications.using(page), // ability custom de ejemplo
    ),
);
```

## Decisiones de diseño relevantes

- **Selectores aislados y verificados en vivo.** No hay `data-testid` en el sitio;
  documentamos los selectores reales en `src/ui/` y en `docs/site-map.md`.
- **Sin esperas fijas.** Se usa `Wait.until(...)` de Serenity, nunca `waitForTimeout`.
- **`isVisible()` estricto.** Serenity verifica viewport + no-obstrucción
  (`elementFromPoint`); por eso se usa `Scroll`/`isPresent()` donde corresponde
  (campos bajo el navbar fijo, modales más altos que el viewport).
- **Acceso al `page` nativo encapsulado.** Algunas Questions (a11y, broken links,
  visibilidad por opacidad) necesitan el DOM/red nativos; ese acceso vive dentro
  de la Question, nunca en el test.
- **Baseline de a11y.** Defectos preexistentes del sitio se fijan como baseline;
  la suite falla solo ante regresiones nuevas.
