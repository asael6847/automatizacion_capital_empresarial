import type { Page } from '@playwright/test';
import { type Actor, Cast, TakeNotes } from '@serenity-js/core';
import { BrowseTheWebWithPlaywright } from '@serenity-js/playwright';
import { CallAnApi } from '@serenity-js/rest';

import { ManageNotifications } from '../abilities/ManageNotifications';
import { DEFAULT_BASE_URL } from '../config/environments';

/**
 * Notas tipadas que los actores pueden guardar durante un escenario
 * (Screenplay "Notepad"). Mantiene la data aislada por test.
 */
export interface HorizonteNotes {
    /** Categoría de servicio seleccionada en el filtro de la sección Servicios. */
    selectedServiceFilter?: string;
}

/**
 * Cast (fábrica de actores) del proyecto.
 *
 * Equipa a **cada** actor con las abilities que necesita para automatizar el
 * sitio de Capital Empresarial Horizonte:
 *
 * - {@link BrowseTheWebWithPlaywright} — manejar el navegador vía la `page` de Playwright.
 * - {@link TakeNotes} — recordar datos entre pasos (notepad tipado).
 * - {@link CallAnApi} — peticiones HTTP (usado por el chequeo de broken links / SEO).
 * - {@link ManageNotifications} — ability personalizada de ejemplo.
 *
 * La lógica de negocio NO vive aquí: este Cast solo otorga capacidades.
 */
export const castOf = (page: Page, baseURL: string = DEFAULT_BASE_URL): Cast =>
    Cast.where((actor: Actor) =>
        actor.whoCan(
            BrowseTheWebWithPlaywright.usingPage(page),
            TakeNotes.usingAnEmptyNotepad<HorizonteNotes>(),
            CallAnApi.at(baseURL),
            ManageNotifications.using(page),
        ),
    );
