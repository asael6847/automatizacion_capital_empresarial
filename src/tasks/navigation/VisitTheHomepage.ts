import { Task, Wait } from '@serenity-js/core';
import { isVisible, Navigate } from '@serenity-js/web';

import { MainMenu } from '../../ui/MainMenu';

/**
 * Task de negocio: el actor visita la página principal de Horizonte Empresarial
 * y espera a que el menú principal sea visible (sin esperas fijas).
 */
export const VisitTheHomepage = (): Task =>
    Task.where(
        `#actor visita la página principal de Horizonte Empresarial`,
        Navigate.to('/'),
        Wait.until(MainMenu.navbar, isVisible()),
    );
