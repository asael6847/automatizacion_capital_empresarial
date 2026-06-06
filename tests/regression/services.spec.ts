import { Ensure, equals, isGreaterThan } from '@serenity-js/assertions';
import { Wait } from '@serenity-js/core';
import { describe, it } from '@serenity-js/playwright-test';

import { SERVICE_CATEGORIES } from '../../src/data/expected-content';
import { VisibleServices } from '../../src/questions/VisibleServices';
import { VisitTheHomepage } from '../../src/tasks/navigation/VisitTheHomepage';
import { FilterServicesBy } from '../../src/tasks/services/FilterServicesBy';

describe('Filtros de Servicios y Soluciones @regression', () => {
    for (const category of SERVICE_CATEGORIES) {
        it(`@regression al filtrar por "${category.label}" solo muestra esa categoría`, async ({
            actor,
        }) => {
            await actor.attemptsTo(
                VisitTheHomepage(),
                FilterServicesBy(category.label),

                // El filtro Isotope anima/oculta tarjetas; esperamos al estado final.
                Wait.until(VisibleServices.categories(), equals([category.className])),
            );
        });
    }

    it('@regression al filtrar por "Todo" muestra todas las categorías', async ({
        actor,
    }) => {
        const allClasses = SERVICE_CATEGORIES.map((c) => c.className).sort();

        await actor.attemptsTo(
            VisitTheHomepage(),
            FilterServicesBy('Reclutamiento de personal'),
            FilterServicesBy('Todo'),
            Wait.until(VisibleServices.categories(), equals(allClasses)),
            Ensure.that(
                VisibleServices.count(),
                isGreaterThan(SERVICE_CATEGORIES.length - 1),
            ),
        );
    });
});
