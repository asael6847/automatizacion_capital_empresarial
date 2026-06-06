import { Task } from '@serenity-js/core';
import { Click } from '@serenity-js/web';

import type { ContactFormData } from '../../data/contact-form.fixtures';
import { ContactSection } from '../../ui/ContactSection';

import { FillContactForm } from './FillContactForm';

/**
 * Task de negocio: el actor rellena y ENVÍA el formulario de contacto.
 *
 * ⚠️ Si los campos son válidos, el sitio hace POST real a `sendemail.php`.
 * En los tests, mockea ese endpoint con {@link MockContactEndpoint} antes de
 * usar esta Task para no enviar correos reales.
 */
export const SubmitContactForm = (data: ContactFormData): Task =>
    Task.where(
        `#actor envía el formulario de contacto`,
        FillContactForm(data),
        Click.on(ContactSection.submitButton),
    );
