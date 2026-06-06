import AxeBuilder from '@axe-core/playwright';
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

export type AxeImpact = 'minor' | 'moderate' | 'serious' | 'critical';

export interface A11yViolation {
    id: string;
    impact: AxeImpact | null;
    help: string;
    nodes: number;
    helpUrl: string;
}

/**
 * Integra axe-core en el patrón Screenplay como una Question.
 *
 * Ejecuta un análisis WCAG 2.1 A/AA sobre la página actual usando el contexto
 * nativo de Playwright y devuelve las violaciones, opcionalmente filtradas por
 * severidad. Permite afirmar, por ejemplo, "cero violaciones críticas".
 */
export class AccessibilityScan {
    /** Todas las violaciones WCAG 2.1 A/AA encontradas en la página actual. */
    static violations(): QuestionAdapter<A11yViolation[]> {
        return Question.about('las violaciones de accesibilidad', async (actor) => {
            const native = await AccessibilityScan.native(actor);

            const results = await new AxeBuilder({ page: native })
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
                .analyze();

            return results.violations.map((v) => ({
                id: v.id,
                impact: (v.impact as AxeImpact | undefined) ?? null,
                help: v.help,
                nodes: v.nodes.length,
                helpUrl: v.helpUrl,
            }));
        });
    }

    /** Solo las violaciones de una severidad concreta (p. ej. 'critical'). */
    static violationsOf(...impacts: AxeImpact[]): QuestionAdapter<A11yViolation[]> {
        return Question.about(
            `las violaciones de accesibilidad de severidad ${impacts.join('/')}`,
            async (actor) => {
                const all = await actor.answer(AccessibilityScan.violations());
                return all.filter((v) => v.impact !== null && impacts.includes(v.impact));
            },
        );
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
