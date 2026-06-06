import type { Page } from '@playwright/test';
import type { Cast } from '@serenity-js/core';

import { castOf } from './src/actors/Actors';

/**
 * Override del fixture `actors` de Serenity/JS Playwright Test.
 *
 * En lugar del cast por defecto, inyecta nuestro {@link castOf} para que cada
 * actor reciba además la ability personalizada `ManageNotifications` y un
 * notepad tipado. Recibe la `page` y el `baseURL` que Playwright resuelve por
 * proyecto/ambiente y los pasa al Cast.
 *
 * Se referencia desde `playwright.config.ts` como `use.actors`.
 */
export const cast = async (
    { page, baseURL }: { page: Page; baseURL?: string },
    use: (value: Cast) => Promise<void>,
): Promise<void> => {
    await use(castOf(page, baseURL));
};
