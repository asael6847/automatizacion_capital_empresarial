import { Ensure, equals } from '@serenity-js/assertions';
import { describe, it } from '@serenity-js/playwright-test';

import { KNOWN_CRITICAL_A11Y_VIOLATIONS } from '../../src/data/a11y-baseline';
import { AccessibilityScan } from '../../src/questions/AccessibilityScan';
import { VisitTheHomepage } from '../../src/tasks/navigation/VisitTheHomepage';

describe('Accesibilidad WCAG 2.1 AA @a11y', () => {
    it('@a11y la página principal no introduce violaciones críticas NUEVAS', async ({
        actor,
    }, testInfo) => {
        await actor.attemptsTo(VisitTheHomepage());

        const all = await actor.answer(AccessibilityScan.violations());
        const critical = await actor.answer(AccessibilityScan.violationsOf('critical'));

        // Reporte completo (críticas/serias/moderadas/menores) para trazabilidad.
        await testInfo.attach('a11y-violations.json', {
            body: JSON.stringify(
                {
                    total: all.length,
                    byImpact: countByImpact(all),
                    knownCriticalBaseline: KNOWN_CRITICAL_A11Y_VIOLATIONS,
                    violations: all,
                },
                null,
                2,
            ),
            contentType: 'application/json',
        });

        // Falla solo ante violaciones críticas FUERA de la baseline (regresiones).
        const newCritical = critical
            .filter((v) => !KNOWN_CRITICAL_A11Y_VIOLATIONS.includes(v.id))
            .map((v) => v.id);

        await actor.attemptsTo(Ensure.that(newCritical, equals([])));
    });

    it('@a11y reporta el conteo de violaciones por severidad', async ({
        actor,
    }, testInfo) => {
        await actor.attemptsTo(VisitTheHomepage());

        const all = await actor.answer(AccessibilityScan.violations());

        await testInfo.attach('a11y-summary.json', {
            body: JSON.stringify(countByImpact(all), null, 2),
            contentType: 'application/json',
        });
    });
});

function countByImpact(
    violations: Array<{ impact: string | null }>,
): Record<string, number> {
    return violations.reduce<Record<string, number>>((acc, v) => {
        const key = v.impact ?? 'unknown';
        acc[key] = (acc[key] ?? 0) + 1;
        return acc;
    }, {});
}
