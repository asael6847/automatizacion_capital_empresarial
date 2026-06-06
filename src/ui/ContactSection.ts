import { By, PageElement, PageElements } from '@serenity-js/web';

/**
 * Locators de la sección de Contacto (`#contact` / `#about-us`).
 *
 * Formulario real: `#main-contact-form` (action `sendemail.php`) con campos
 * `#name`, `#email`, `#message` (todos `required`) y un botón submit.
 * OJO: el campo email es `type="text"` en el sitio (no `type="email"`),
 * así que la validación de formato del navegador NO aplica nativamente.
 */
export class ContactSection {
    static readonly form = PageElement.located(By.css('#main-contact-form')).describedAs(
        'el formulario de contacto',
    );

    static readonly nameField = PageElement.located(
        By.css('#main-contact-form #name'),
    ).describedAs('el campo "Nombre"');

    static readonly emailField = PageElement.located(
        By.css('#main-contact-form #email'),
    ).describedAs('el campo "Correo Electrónico"');

    static readonly messageField = PageElement.located(
        By.css('#main-contact-form #message'),
    ).describedAs('el campo "Mensaje"');

    static readonly submitButton = PageElement.located(
        By.css('#main-contact-form button[type="submit"]'),
    ).describedAs('el botón de enviar');

    /** Enlaces mailto de la sección de contacto. */
    static readonly emailLinks = PageElements.located(
        By.css('a[href^="mailto:"]'),
    ).describedAs('los enlaces de email');

    /** Enlaces tel de la sección de contacto. */
    static readonly phoneLinks = PageElements.located(
        By.css('a[href^="tel:"]'),
    ).describedAs('los enlaces de teléfono');
}
