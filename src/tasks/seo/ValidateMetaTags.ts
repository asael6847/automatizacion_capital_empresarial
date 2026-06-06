import { Ensure, isGreaterThan } from '@serenity-js/assertions';
import { Task } from '@serenity-js/core';

import { PageMetadata } from '../../questions/PageMetadata';

/**
 * Task de negocio: el actor valida los invariantes básicos de SEO de la página
 * actual: que el `<title>` sea descriptivo y que exista al menos un `<h1>`.
 *
 * HALLAZGOS documentados (no se afirman como cumplidos aquí; se reportan en la
 * suite `tests/seo`): el home define DOS `<h1>` (lo ideal es uno solo), el
 * `<meta name="description">` está VACÍO y NO hay OG tags. Son oportunidades
 * de mejora detectadas por el framework, no regresiones que este task vigile.
 */
export const ValidateMetaTags = (): Task =>
    Task.where(
        `#actor valida los meta tags de SEO de la página`,
        Ensure.that(PageMetadata.title().length, isGreaterThan(10)),
        Ensure.that(PageMetadata.h1Count(), isGreaterThan(0)),
    );
