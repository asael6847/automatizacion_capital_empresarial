import type { Dialog, Page } from '@playwright/test';
import { Ability } from '@serenity-js/core';

/**
 * Ability personalizada de ejemplo.
 *
 * Da al actor la capacidad de **gestionar notificaciones del navegador**:
 * descartar automáticamente los diálogos nativos (`alert`, `confirm`, `beforeunload`)
 * que podrían bloquear un escenario, y llevar registro de los mensajes vistos
 * para poder hacer aserciones sobre ellos más tarde.
 *
 * Demuestra cómo extender el patrón Screenplay con capacidades a medida sin
 * acoplar la lógica a una página concreta — la lógica de negocio vive en las
 * Tasks/Interactions, esta Ability solo expone el "poder" técnico.
 *
 * @example
 * actor.whoCan(ManageNotifications.using(page));
 * // dentro de una Interaction:
 * ManageNotifications.as(actor).dismissDialogsAutomatically();
 */
export class ManageNotifications extends Ability {
    private readonly seenMessages: string[] = [];

    static using(page: Page): ManageNotifications {
        return new ManageNotifications(page);
    }

    protected constructor(private readonly page: Page) {
        super();
    }

    /**
     * Registra un handler que descarta cualquier diálogo nativo en cuanto aparece,
     * guardando su mensaje para inspección posterior. Evita el uso de esperas fijas.
     */
    dismissDialogsAutomatically(): void {
        this.page.on('dialog', (dialog: Dialog) => {
            this.seenMessages.push(dialog.message());
            void dialog.dismiss().catch(() => undefined);
        });
    }

    /** Mensajes de los diálogos que se han visto y descartado durante el escenario. */
    notificationsSeen(): readonly string[] {
        return [...this.seenMessages];
    }
}
