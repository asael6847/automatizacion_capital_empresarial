import { Ensure, includes, isGreaterThan } from '@serenity-js/assertions';
import { describe, it } from '@serenity-js/playwright-test';
import { isVisible, Page, Text } from '@serenity-js/web';

import { MENU_ITEMS } from '../../src/data/expected-content';
import { VisitTheHomepage } from '../../src/tasks/navigation/VisitTheHomepage';
import { MainMenu } from '../../src/ui/MainMenu';

describe('Home @smoke', () => {
    it('@smoke @critical carga con el título y los enlaces principales del menú', async ({
        actor,
    }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),

            // El <title> identifica a la empresa.
            Ensure.that(Page.current().title(), includes('Horizonte')),

            // El logo de marca es visible.
            Ensure.that(MainMenu.brandLogo, isVisible()),

            // Los 4 enlaces clave del menú están presentes con su texto.
            Ensure.that(
                Text.of(MainMenu.quienesSomosLink),
                includes(MENU_ITEMS.quienesSomos),
            ),
            Ensure.that(Text.of(MainMenu.serviciosLink), includes('SERVICIOS')),
            Ensure.that(Text.of(MainMenu.mapaLink), includes(MENU_ITEMS.mapa)),
            Ensure.that(Text.of(MainMenu.contactoLink), includes('CONTACTO')),
        );
    });

    it('@smoke presenta una barra de navegación con varios enlaces', async ({
        actor,
    }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),
            Ensure.that(MainMenu.navbar, isVisible()),
            Ensure.that(MainMenu.links.count(), isGreaterThan(3)),
        );
    });
});
