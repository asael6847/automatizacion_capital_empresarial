import { type Answerable, Task, Wait } from '@serenity-js/core';
import { Click, isVisible, type PageElement } from '@serenity-js/web';

import { HomePage } from '../../ui/HomePage';
import { MainMenu } from '../../ui/MainMenu';

/**
 * Secciones navegables del menú principal, mapeadas a su enlace y a la sección
 * de destino. Esto traduce intención de negocio ("ir a Contacto") a los
 * locators concretos, sin filtrar selectores frágiles al test.
 */
const sections = {
    'Quiénes Somos': {
        link: MainMenu.quienesSomosLink,
        target: HomePage.quienesSomosSection,
    },
    'Servicios y Soluciones': {
        link: MainMenu.serviciosLink,
        target: HomePage.serviciosSection,
    },
    Mapa: { link: MainMenu.mapaLink, target: HomePage.mapaSection },
    'Contacto y Ventas': {
        link: MainMenu.contactoLink,
        target: HomePage.contactoSection,
    },
} satisfies Record<
    string,
    { link: Answerable<PageElement>; target: Answerable<PageElement> }
>;

export type SectionName = keyof typeof sections;

/**
 * Task de negocio: el actor navega a una sección del sitio desde el menú
 * principal y espera a que la sección de destino sea visible.
 */
export const NavigateToSection = (section: SectionName): Task => {
    const { link, target } = sections[section];

    return Task.where(
        `#actor navega a la sección "${section}"`,
        Click.on(link),
        Wait.until(target, isVisible()),
    );
};
