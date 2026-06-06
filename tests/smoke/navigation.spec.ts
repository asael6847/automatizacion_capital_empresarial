import { Ensure, isPresent } from '@serenity-js/assertions';
import { describe, it } from '@serenity-js/playwright-test';
import { isVisible } from '@serenity-js/web';

import { NavigateToSection } from '../../src/tasks/navigation/NavigateToSection';
import { VisitTheHomepage } from '../../src/tasks/navigation/VisitTheHomepage';
import { HomePage } from '../../src/ui/HomePage';

describe('Navegación principal @smoke', () => {
    it('@smoke lleva a la sección "Quiénes Somos"', async ({ actor }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),
            NavigateToSection('Quiénes Somos'),
            Ensure.that(HomePage.quienesSomosSection, isVisible()),
        );
    });

    it('@smoke lleva a la sección "Servicios y Soluciones"', async ({ actor }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),
            NavigateToSection('Servicios y Soluciones'),
            Ensure.that(HomePage.serviciosSection, isVisible()),
        );
    });

    it('@smoke lleva a la sección "Contacto y Ventas"', async ({ actor }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),
            NavigateToSection('Contacto y Ventas'),
            Ensure.that(HomePage.contactoSection, isPresent()),
        );
    });
});
