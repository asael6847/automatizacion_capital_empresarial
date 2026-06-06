import { Ensure, contain, includes } from '@serenity-js/assertions';
// `contain` → el array contiene el elemento · `includes` → el string contiene la subcadena
import { describe, it } from '@serenity-js/playwright-test';

import { CONTACT } from '../../src/data/expected-content';
import { ContactInfo } from '../../src/questions/ContactInfo';
import { VisitTheHomepage } from '../../src/tasks/navigation/VisitTheHomepage';

describe('Información de contacto @smoke', () => {
    it('@smoke @critical publica los emails de contacto, ventas y reclutamiento', async ({
        actor,
    }) => {
        await actor.attemptsTo(VisitTheHomepage());

        for (const email of CONTACT.emails) {
            await actor.attemptsTo(Ensure.that(ContactInfo.emails(), contain(email)));
        }
    });

    it('@smoke publica los teléfonos de las oficinas', async ({ actor }) => {
        await actor.attemptsTo(VisitTheHomepage());

        // Los teléfonos aparecen en el texto visible como (01-55) 52-56-44-90 / 02.
        for (const phone of CONTACT.phones) {
            await actor.attemptsTo(Ensure.that(ContactInfo.bodyText(), includes(phone)));
        }
    });

    it('@smoke muestra la dirección de las oficinas en CDMX', async ({ actor }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),
            Ensure.that(ContactInfo.bodyText(), includes('Baja California # 281')),
            Ensure.that(ContactInfo.bodyText(), includes('06170')),
        );
    });
});
