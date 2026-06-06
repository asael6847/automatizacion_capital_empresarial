import { isPresent } from '@serenity-js/assertions';
import { Task, Wait } from '@serenity-js/core';
import { Clear, Enter, Scroll } from '@serenity-js/web';

import type { ContactFormData } from '../../data/contact-form.fixtures';
import { ContactSection } from '../../ui/ContactSection';

/**
 * Task de negocio: el actor RELLENA (sin enviar) el formulario de contacto.
 *
 * Limpia cada campo antes de escribir (idempotente / data aislada). Solo
 * escribe valores no vacíos, para poder reutilizarla también en escenarios de
 * validación. No hace submit: úsala cuando quieras verificar la captura de
 * datos sin disparar el endpoint real `sendemail.php`.
 */
export const FillContactForm = (data: ContactFormData): Task =>
    Task.where(
        `#actor rellena el formulario de contacto`,
        Scroll.to(ContactSection.form),
        Wait.until(ContactSection.nameField, isPresent()),

        Clear.theValueOf(ContactSection.nameField),
        ...(data.name ? [Enter.theValue(data.name).into(ContactSection.nameField)] : []),

        Clear.theValueOf(ContactSection.emailField),
        ...(data.email
            ? [Enter.theValue(data.email).into(ContactSection.emailField)]
            : []),

        Clear.theValueOf(ContactSection.messageField),
        ...(data.message
            ? [Enter.theValue(data.message).into(ContactSection.messageField)]
            : []),
    );
