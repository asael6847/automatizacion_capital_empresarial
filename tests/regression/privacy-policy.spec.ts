import { Ensure, includes, isPresent } from '@serenity-js/assertions';
import { describe, it } from '@serenity-js/playwright-test';

import { PRIVACY_KEYWORDS } from '../../src/data/expected-content';
import { ContactInfo } from '../../src/questions/ContactInfo';
import { OpenPrivacyPolicy } from '../../src/tasks/navigation/OpenPrivacyPolicy';
import { VisitTheHomepage } from '../../src/tasks/navigation/VisitTheHomepage';
import { Footer } from '../../src/ui/Footer';

describe('Aviso de Privacidad @regression', () => {
    it('@regression el enlace de Aviso de Privacidad está presente', async ({
        actor,
    }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),
            Ensure.that(Footer.privacyLink, isPresent()),
        );
    });

    it('@regression al abrirlo, el contenido incluye las palabras clave legales', async ({
        actor,
    }) => {
        await actor.attemptsTo(VisitTheHomepage(), OpenPrivacyPolicy());

        // El texto del documento incluye los términos legales esperados.
        for (const keyword of PRIVACY_KEYWORDS) {
            await actor.attemptsTo(
                Ensure.that(ContactInfo.bodyText(), includes(keyword)),
            );
        }
    });
});
