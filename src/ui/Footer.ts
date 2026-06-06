import { By, PageElement } from '@serenity-js/web';

/**
 * Locators del pie de página (`#footer`) y del modal de Aviso de Privacidad.
 *
 * El aviso de privacidad se abre como modal de Bootstrap (`#myModal`),
 * disparado por un enlace con `data-toggle="modal" data-target="#myModal"`.
 */
export class Footer {
    static readonly footer = PageElement.located(By.css('#footer')).describedAs(
        'el pie de página',
    );

    static readonly address = PageElement.located(
        By.cssContainingText('*', 'Baja California'),
    ).describedAs('la dirección de las oficinas');

    /** Enlace que abre el modal del Aviso de Privacidad. */
    static readonly privacyLink = PageElement.located(
        By.css('a[data-target="#myModal"], a[href="#myModal"]'),
    ).describedAs('el enlace "Aviso de Privacidad"');

    /** Modal del Aviso de Privacidad. */
    static readonly privacyModal = PageElement.located(By.css('#myModal')).describedAs(
        'el modal del Aviso de Privacidad',
    );

    static readonly privacyModalBody = PageElement.located(
        By.css('#myModal .modal-body'),
    ).describedAs('el contenido del Aviso de Privacidad');
}
