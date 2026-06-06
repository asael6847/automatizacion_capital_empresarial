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

/** Resultado de comprobar un enlace. */
export interface LinkCheckResult {
    url: string;
    status: number;
    ok: boolean;
}

/**
 * Question que crawlea los enlaces internos del documento actual y comprueba
 * el status HTTP de cada uno, usando el contexto de red de Playwright (mismas
 * cookies/headers que el navegador). Reporta los que no devuelven 2xx/3xx.
 */
export class BrokenLinks {
    /** Comprueba todos los enlaces internos (mismo host) del documento actual. */
    static internal(): QuestionAdapter<LinkCheckResult[]> {
        return Question.about('los enlaces internos rotos', async (actor) => {
            const native = await BrokenLinks.native(actor);
            const baseHost = new URL(native.url()).host;

            const hrefs: string[] = await native.$$eval('a[href]', (links) =>
                links
                    .map((l) => (l as HTMLAnchorElement).href)
                    .filter((h) => h.startsWith('http')),
            );

            const internalUrls = [...new Set(hrefs)].filter((href) => {
                try {
                    return new URL(href).host === baseHost;
                } catch {
                    return false;
                }
            });

            const request = native.context().request;
            const results: LinkCheckResult[] = [];

            for (const url of internalUrls) {
                try {
                    const response = await request.get(url, {
                        maxRedirects: 5,
                        timeout: 15_000,
                    });
                    const status = response.status();
                    results.push({ url, status, ok: status < 400 });
                } catch {
                    results.push({ url, status: 0, ok: false });
                }
            }

            return results;
        });
    }

    /** Solo los enlaces que fallan (status ≥ 400 o error de red). */
    static broken(): QuestionAdapter<LinkCheckResult[]> {
        return Question.about('los enlaces rotos', async (actor) => {
            const all = await actor.answer(BrokenLinks.internal());
            return all.filter((r) => !r.ok);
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
