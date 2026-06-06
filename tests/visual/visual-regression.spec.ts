import { describe, expect, it } from '@serenity-js/playwright-test';

import { VISUAL_VIEWPORT } from '../../src/config/browsers';
import { NavigateToSection } from '../../src/tasks/navigation/NavigateToSection';
import { VisitTheHomepage } from '../../src/tasks/navigation/VisitTheHomepage';

/**
 * Regresión visual con snapshots de Playwright.
 *
 * La navegación se hace con el DSL de Screenplay; el `page` solo se usa para la
 * comparación visual (toHaveScreenshot), que es inherente a este tipo de prueba.
 * Baselines deterministas: viewport fijo 1280x720, animaciones deshabilitadas,
 * tolerancia 0.2% de píxeles.
 */
describe('Regresión visual @visual', () => {
    it('@visual home above-the-fold', async ({ actor, page }) => {
        await page.setViewportSize(VISUAL_VIEWPORT);
        await actor.attemptsTo(VisitTheHomepage());

        await expect(page).toHaveScreenshot('home-above-the-fold.png', {
            maxDiffPixelRatio: 0.002,
            animations: 'disabled',
        });
    });

    it('@visual sección de servicios', async ({ actor, page }) => {
        await page.setViewportSize(VISUAL_VIEWPORT);
        await actor.attemptsTo(
            VisitTheHomepage(),
            NavigateToSection('Servicios y Soluciones'),
        );

        const native = page.locator('#portfolio');
        await expect(native).toHaveScreenshot('servicios.png', {
            maxDiffPixelRatio: 0.002,
            animations: 'disabled',
        });
    });

    it('@visual sección de contacto', async ({ actor, page }) => {
        await page.setViewportSize(VISUAL_VIEWPORT);
        await actor.attemptsTo(
            VisitTheHomepage(),
            NavigateToSection('Contacto y Ventas'),
        );

        const native = page.locator('#about-us');
        await expect(native).toHaveScreenshot('contacto.png', {
            maxDiffPixelRatio: 0.002,
            animations: 'disabled',
        });
    });
});
