import { Interaction, type QuestionAdapter, Question } from '@serenity-js/core';
import { BrowseTheWeb } from '@serenity-js/web';

/** Interfaz mínima para acceder a la página nativa de Playwright. */
interface WithNativePage {
    nativePage(): Promise<import('@playwright/test').Page>;
}

/**
 * Estado del mock a nivel de worker. Playwright ejecuta los tests de un mismo
 * worker de forma secuencial, y cada worker es un proceso aislado, por lo que
 * esta bandera es segura por test (se reinicia al montar el mock).
 */
let endpointWasHit = false;

/**
 * Interaction de soporte: intercepta el endpoint `sendemail.php` (que el sitio
 * invoca por AJAX) y responde con un "éxito" simulado, evitando enviar correos
 * reales. Registra si el formulario realmente disparó el envío.
 */
export class MockContactEndpoint {
    /** Monta el mock: `sendemail.php` devolverá 200 y se registrará el hit. */
    static toRespondWithSuccess(): Interaction {
        return Interaction.where(
            `#actor mockea el endpoint de contacto para responder con éxito`,
            async (actor) => {
                const page = (await BrowseTheWeb.as(
                    actor,
                ).currentPage()) as unknown as WithNativePage;
                const native = await page.nativePage();

                endpointWasHit = false;
                await native.route('**/sendemail.php', (route) => {
                    endpointWasHit = true;
                    void route.fulfill({
                        status: 200,
                        contentType: 'text/html; charset=utf-8',
                        body: '<html><body><h1>OK</h1></body></html>',
                    });
                });
            },
        );
    }

    /** Question: ¿el formulario disparó el envío al endpoint (mockeado)? */
    static wasCalled(): QuestionAdapter<boolean> {
        return Question.about(
            'si el envío llegó al endpoint de contacto',
            () => endpointWasHit,
        );
    }
}
