import { By, PageElement, PageElements } from '@serenity-js/web';

/**
 * Locators del menú principal (navbar Bootstrap del sitio).
 *
 * Selectores reales descubiertos durante la exploración (ver `docs/site-map.md`).
 * OJO: el navbar NO es un `<nav>`, es un `<div id="navbar" class="navbar ...">`,
 * y el menú es un `<ul class="nav navbar-nav">` con `<li><a href="#...">`.
 *
 * El sitio usa anclas internas cuyo `href` NO coincide con el texto del enlace
 * (template heredado):
 *
 *   | Texto visible            | href real    |
 *   |--------------------------|--------------|
 *   | QUIENES SOMOS            | #services    |
 *   | SERVICIOS Y SOLUCIONES   | #portfolio   |
 *   | MAPA                     | #pricing     |
 *   | CONTACTO Y VENTAS        | #about-us    |
 *
 * No hay `data-testid` en el sitio; localizamos por el `href` del ancla (estable)
 * dentro del menú. Estos UI modules SOLO agrupan locators tipados, sin lógica.
 */
export class MainMenu {
    static readonly navbar = PageElement.located(By.css('#navbar')).describedAs(
        'la barra de navegación principal',
    );

    static readonly brandLogo = PageElement.located(
        By.css('.navbar-brand.horizonte-logo'),
    ).describedAs('el logo de Horizonte Empresarial');

    static readonly links = PageElements.located(By.css('.navbar-nav a')).describedAs(
        'los enlaces del menú',
    );

    static readonly quienesSomosLink = PageElement.located(
        By.css('.navbar-nav a[href="#services"]'),
    ).describedAs('el enlace "Quiénes Somos"');

    static readonly serviciosLink = PageElement.located(
        By.css('.navbar-nav a[href="#portfolio"]'),
    ).describedAs('el enlace "Servicios y Soluciones"');

    static readonly mapaLink = PageElement.located(
        By.css('.navbar-nav a[href="#pricing"]'),
    ).describedAs('el enlace "Mapa"');

    static readonly contactoLink = PageElement.located(
        By.css('.navbar-nav a[href="#about-us"]'),
    ).describedAs('el enlace "Contacto y Ventas"');
}
