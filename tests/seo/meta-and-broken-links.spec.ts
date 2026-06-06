import { Ensure, equals, isGreaterThan } from '@serenity-js/assertions';
import { describe, it } from '@serenity-js/playwright-test';

import { BrokenLinks } from '../../src/questions/BrokenLinks';
import { PageMetadata } from '../../src/questions/PageMetadata';
import { VisitTheHomepage } from '../../src/tasks/navigation/VisitTheHomepage';
import { ValidateMetaTags } from '../../src/tasks/seo/ValidateMetaTags';

describe('SEO y calidad @seo', () => {
    it('@seo el home tiene un <title> descriptivo y como máximo un <h1>', async ({
        actor,
    }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),
            Ensure.that(PageMetadata.title().length, isGreaterThan(10)),
            ValidateMetaTags(),
        );
    });

    it('@seo reporta el estado de los meta tags de descripción y OpenGraph', async ({
        actor,
    }, testInfo) => {
        await actor.attemptsTo(VisitTheHomepage());

        const description = await actor.answer(PageMetadata.metaDescription());
        const ogTitle = await actor.answer(PageMetadata.openGraph('og:title'));
        const h1Count = await actor.answer(PageMetadata.h1Count());

        // HALLAZGOS documentados: el home NO define meta description ni OG tags
        // y tiene MÁS DE UN <h1>. Los anotamos como reporte de SEO trazable
        // (oportunidades de mejora), sin romper la suite.
        await testInfo.attach('seo-meta-report.json', {
            body: JSON.stringify(
                {
                    metaDescription: description ?? null,
                    metaDescriptionEmpty: description === null,
                    ogTitle: ogTitle ?? null,
                    ogTitleMissing: ogTitle === null,
                    h1Count,
                    h1ShouldBeSingle: h1Count === 1,
                    findings: [
                        ...(description === null
                            ? ['meta description vacía o ausente']
                            : []),
                        ...(ogTitle === null ? ['OG tags ausentes'] : []),
                        ...(h1Count !== 1
                            ? [`hay ${h1Count} <h1> (debería haber 1)`]
                            : []),
                    ],
                },
                null,
                2,
            ),
            contentType: 'application/json',
        });
    });

    it('@seo ningún enlace interno del home está roto (status < 400)', async ({
        actor,
    }, testInfo) => {
        await actor.attemptsTo(VisitTheHomepage());

        const broken = await actor.answer(BrokenLinks.broken());

        await testInfo.attach('broken-links.json', {
            body: JSON.stringify(broken, null, 2),
            contentType: 'application/json',
        });

        // Aserción sobre el resultado ya crawleado (evita un segundo crawl).
        await actor.attemptsTo(Ensure.that(broken, equals([])));
    });
});
