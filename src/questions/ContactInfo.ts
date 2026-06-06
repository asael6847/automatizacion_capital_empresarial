import {
    type AnswersQuestions,
    type QuestionAdapter,
    Question,
    type UsesAbilities,
} from '@serenity-js/core';
import { BrowseTheWeb } from '@serenity-js/web';

/** Interfaz mínima para acceder a la página nativa de Playwright. */
interface WithNativePage {
    nativePage(): Promise<import('@playwright/test').Page>;
}

/**
 * Questions sobre la información de contacto publicada en el sitio:
 * emails (mailto), teléfonos (tel) y el texto completo de la página.
 */
export class ContactInfo {
    /** Direcciones de email extraídas de los enlaces `mailto:`. */
    static emails(): QuestionAdapter<string[]> {
        return Question.about('los emails de contacto', async (actor) => {
            const native = await ContactInfo.native(actor);
            const hrefs = await native.$$eval('a[href^="mailto:"]', (links) =>
                links.map((l) => (l as HTMLAnchorElement).href.replace(/^mailto:/, '')),
            );
            return [...new Set(hrefs)];
        });
    }

    /** Teléfonos normalizados (solo dígitos) extraídos de los enlaces `tel:`. */
    static phones(): QuestionAdapter<string[]> {
        return Question.about('los teléfonos de contacto', async (actor) => {
            const native = await ContactInfo.native(actor);
            const hrefs = await native.$$eval('a[href^="tel:"]', (links) =>
                links.map((l) =>
                    (l as HTMLAnchorElement).href.replace(/^tel:/, '').replace(/\D/g, ''),
                ),
            );
            return [...new Set(hrefs)];
        });
    }

    /** Texto completo y normalizado del `<body>` (para buscar dirección, etc.). */
    static bodyText(): QuestionAdapter<string> {
        return Question.about('el texto de la página', async (actor) => {
            const native = await ContactInfo.native(actor);
            const text = await native.locator('body').innerText();
            return text.replace(/\s+/g, ' ').trim();
        });
    }

    private static async native(
        actor: AnswersQuestions & UsesAbilities,
    ): Promise<import('@playwright/test').Page> {
        const page = (await BrowseTheWeb.as(
            actor,
        ).currentPage()) as unknown as WithNativePage;
        return page.nativePage();
    }
}
