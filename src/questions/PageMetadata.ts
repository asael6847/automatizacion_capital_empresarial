import {
    type AnswersQuestions,
    type QuestionAdapter,
    Question,
    type UsesAbilities,
} from '@serenity-js/core';
import { BrowseTheWeb, By, Page, PageElements } from '@serenity-js/web';

/** Interfaz mínima para acceder a la página nativa de Playwright. */
interface WithNativePage {
    nativePage(): Promise<import('@playwright/test').Page>;
}

/**
 * Questions sobre los metadatos de la página (SEO).
 *
 * `metaDescription` y `openGraph` son TOLERANTES: devuelven `null` si el tag
 * no existe o está vacío (en vez de fallar esperando un elemento ausente).
 * Esto permite REPORTAR hallazgos de SEO — el home de Horizonte, p. ej., no
 * define `meta description` ni OG tags (ver suite `tests/seo`).
 */
export class PageMetadata {
    /** Título de la página (contenido de `<title>`). */
    static title(): QuestionAdapter<string> {
        return Page.current().title();
    }

    /** Contenido del `<meta name="description">`, o `null` si falta/está vacío. */
    static metaDescription(): QuestionAdapter<string | null> {
        return Question.about('la meta descripción', async (actor) => {
            const native = await PageMetadata.native(actor);
            // querySelector NO espera: devuelve null de inmediato si no existe.
            return native.evaluate(() => {
                const meta = document.querySelector('meta[name="description"]');
                const content = meta?.getAttribute('content')?.trim();
                return content && content.length > 0 ? content : null;
            });
        });
    }

    /** Contenido de un OG tag (p. ej. `og:title`), o `null` si falta. */
    static openGraph(property: string): QuestionAdapter<string | null> {
        return Question.about(`el OG tag "${property}"`, async (actor) => {
            const native = await PageMetadata.native(actor);
            return native.evaluate((prop) => {
                const meta = document.querySelector(`meta[property="${prop}"]`);
                const content = meta?.getAttribute('content')?.trim();
                return content && content.length > 0 ? content : null;
            }, property);
        });
    }

    /** Número de elementos `<h1>` en la página (debería ser exactamente 1). */
    static h1Count(): QuestionAdapter<number> {
        return PageElements.located(By.css('h1'))
            .describedAs('los encabezados h1')
            .count();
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
