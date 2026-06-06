import { By, PageElement } from '@serenity-js/web';

/**
 * Locators de la página principal (Home) y sus secciones ancladas.
 * IDs de sección reales (ver `docs/site-map.md`):
 *   #slider (hero) · #services (Quiénes Somos) · #portfolio (Servicios) ·
 *   #pricing (Mapa) · #about-us / #contact (Contacto) · #footer
 */
export class HomePage {
    static readonly heroSlider = PageElement.located(By.css('#slider')).describedAs(
        'el slider/hero principal',
    );

    static readonly carousel = PageElement.located(By.css('#myCarousel')).describedAs(
        'el carrusel del hero',
    );

    static readonly quienesSomosSection = PageElement.located(
        By.css('#services'),
    ).describedAs('la sección "Quiénes Somos"');

    static readonly serviciosSection = PageElement.located(
        By.css('#portfolio'),
    ).describedAs('la sección "Servicios y Soluciones"');

    static readonly mapaSection = PageElement.located(By.css('#pricing')).describedAs(
        'la sección "Mapa"',
    );

    static readonly contactoSection = PageElement.located(
        By.css('#about-us'),
    ).describedAs('la sección "Contacto y Ventas"');

    static readonly h1 = PageElement.located(By.css('h1')).describedAs(
        'el encabezado principal h1',
    );
}
