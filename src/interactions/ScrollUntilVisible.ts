import { type Answerable, Interaction } from '@serenity-js/core';
import { type PageElement } from '@serenity-js/web';

/**
 * Interaction personalizada: desplaza la página hasta que el elemento objetivo
 * quede dentro del viewport (sin esperas fijas). Encapsula la mecánica de
 * scroll para que las Tasks se lean como prosa de negocio.
 *
 * @example
 * actor.attemptsTo(ScrollUntilVisible.the(Footer.privacyLink));
 */
export class ScrollUntilVisible {
    static the(target: Answerable<PageElement>): Interaction {
        return Interaction.where(
            `#actor se desplaza hasta que el elemento objetivo sea visible`,
            async (actor) => {
                const element = await actor.answer(target);
                await element.scrollIntoView();
            },
        );
    }
}
