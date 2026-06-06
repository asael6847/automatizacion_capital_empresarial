import { type QuestionAdapter, Question } from '@serenity-js/core';
import { BrowseTheWeb } from '@serenity-js/web';

import { SERVICE_CATEGORIES } from '../data/expected-content';

/** Interfaz mínima para acceder a la página nativa de Playwright. */
interface WithNativePage {
    nativePage(): Promise<import('@playwright/test').Page>;
}

/**
 * Questions sobre las tarjetas de servicio VISIBLES tras aplicar un filtro.
 *
 * El filtro de portafolio oculta tarjetas con `display:none`/`visibility`,
 * así que contamos solo las realmente visibles inspeccionando el DOM en vivo.
 */
export class VisibleServices {
    /** Clases de categoría únicas (ordenadas) de las tarjetas visibles. */
    static categories(): QuestionAdapter<string[]> {
        return Question.about('las categorías de servicios visibles', async (actor) => {
            // Justificado: necesitamos el DOM en vivo para distinguir visibilidad real.
            const page = (await BrowseTheWeb.as(
                actor,
            ).currentPage()) as unknown as WithNativePage;
            const native = await page.nativePage();

            const knownClasses: string[] = SERVICE_CATEGORIES.map((c) => c.className);

            const found = await native.$$eval(
                '.portfolio-item',
                (items, classes) =>
                    items
                        .filter((el) => {
                            // El filtro Isotope del sitio NO usa display:none para
                            // ocultar: anima a opacity:0 (las tarjetas siguen en
                            // el flujo). Por eso la opacidad es la señal fiable.
                            const style = window.getComputedStyle(el);
                            return (
                                style.display !== 'none' &&
                                style.visibility !== 'hidden' &&
                                Number.parseFloat(style.opacity) > 0 &&
                                (el as HTMLElement).offsetParent !== null
                            );
                        })
                        .flatMap((el) => classes.filter((c) => el.classList.contains(c))),
                knownClasses,
            );

            return [...new Set(found)].sort();
        });
    }

    /** Número de tarjetas de servicio visibles. */
    static count(): QuestionAdapter<number> {
        return Question.about('el número de servicios visibles', async (actor) => {
            const categories = await actor.answer(VisibleServices.categories());
            return categories.length;
        });
    }
}
