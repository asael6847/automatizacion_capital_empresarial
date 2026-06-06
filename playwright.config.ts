import { defineConfig, devices } from '@playwright/test';
import type { Cast } from '@serenity-js/core';
import type {
    SerenityFixtures,
    SerenityWorkerFixtures,
} from '@serenity-js/playwright-test';

import { cast } from './serenity.config';

/**
 * URL base bajo prueba. Configurable por la variable de entorno `BASE_URL`
 * para poder apuntar a distintos ambientes (prod, staging) sin tocar código.
 */
const baseURL = process.env.BASE_URL ?? 'https://www.horizonteempresarial.com.mx';

/** Reintentos: 2 en CI (red inestable), 0 en local para feedback inmediato. */
const isCI = Boolean(process.env.CI);

export default defineConfig<SerenityFixtures, SerenityWorkerFixtures>({
    testDir: './tests',
    outputDir: './test-results',

    /* Cada test debe ser independiente y ejecutable en paralelo. */
    fullyParallel: true,
    forbidOnly: isCI,
    retries: isCI ? 2 : 0,
    workers: isCI ? 2 : undefined,

    /* Timeout generoso porque el sitio real puede ser lento. */
    timeout: 60_000,
    expect: { timeout: 10_000 },

    /**
     * Reporters:
     * - Serenity/JS (principal): orquesta los stage crew members y genera
     *   los eventos que consume el reporte Serenity BDD HTML.
     * - HTML nativo de Playwright (respaldo visual rápido).
     * - line: feedback compacto en consola/CI.
     */
    reporter: [
        ['line'],
        [
            '@serenity-js/playwright-test',
            {
                crew: [
                    '@serenity-js/console-reporter',
                    ['@serenity-js/serenity-bdd', { specDirectory: './tests' }],
                    [
                        '@serenity-js/core:ArtifactArchiver',
                        { outputDirectory: './reports/serenity' },
                    ],
                ],
            },
        ],
        ['html', { open: 'never', outputFolder: './reports/playwright' }],
    ],

    use: {
        baseURL,

        /* Nombre del actor por defecto inyectado vía el fixture `actor`. */
        defaultActorName: 'Camila',

        /*
         * Cast personalizado de actores con sus abilities (Screenplay).
         * Serenity/JS acepta un fixture-override (función con `page`/`baseURL`)
         * en runtime; el tipo estático de `actors` es `Cast`, de ahí el cast.
         */
        actors: cast as unknown as Cast,

        /* Evidencia automática para debugging de fallos. */
        trace: 'on-first-retry',
        video: 'retain-on-failure',
        screenshot: 'only-on-failure',

        /* El Photographer de Serenity toma fotos de los fallos. */
        crew: [['@serenity-js/web:Photographer', { strategy: 'TakePhotosOfFailures' }]],
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },
        {
            name: 'mobile-chrome',
            use: { ...devices['Pixel 5'] },
        },
        {
            name: 'mobile-safari',
            use: { ...devices['iPhone 13'] },
        },
    ],
});
