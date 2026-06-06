import { Ensure, equals, isPresent, isTrue } from '@serenity-js/assertions';
import { Wait } from '@serenity-js/core';
import { describe, it } from '@serenity-js/playwright-test';
import { Attribute, Value } from '@serenity-js/web';

import {
    invalidContactData,
    validContactData,
} from '../../src/data/contact-form.fixtures';
import { MockContactEndpoint } from '../../src/interactions/MockContactEndpoint';
import { FillContactForm } from '../../src/tasks/contact/FillContactForm';
import { SubmitContactForm } from '../../src/tasks/contact/SubmitContactForm';
import { VisitTheHomepage } from '../../src/tasks/navigation/VisitTheHomepage';
import { ContactSection } from '../../src/ui/ContactSection';

describe('Formulario de contacto @regression', () => {
    it('@regression presenta los campos obligatorios Nombre, Email y Mensaje', async ({
        actor,
    }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),
            Ensure.that(ContactSection.form, isPresent()),
            Ensure.that(ContactSection.nameField, isPresent()),
            Ensure.that(ContactSection.emailField, isPresent()),
            Ensure.that(ContactSection.messageField, isPresent()),

            // Los campos están marcados como `required` (validación HTML5 nativa).
            Ensure.that(
                Attribute.called('required').of(ContactSection.nameField),
                isPresent(),
            ),
        );
    });

    it('@regression con todos los campos vacíos el formulario no se envía (campos required)', async ({
        actor,
    }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),
            SubmitContactForm(invalidContactData.allEmpty()),

            // Al ser `required`, el navegador bloquea el submit: el campo Nombre
            // sigue presente y vacío (no hubo navegación ni envío).
            Ensure.that(ContactSection.nameField, isPresent()),
            Ensure.that(
                Attribute.called('value').of(ContactSection.nameField),
                equals(''),
            ),
        );
    });

    it('@regression captura correctamente los datos válidos antes de enviar', async ({
        actor,
    }) => {
        const data = validContactData();

        await actor.attemptsTo(
            VisitTheHomepage(),
            FillContactForm(data),

            // Value.of lee el valor VIVO del input (la propiedad), no el
            // atributo HTML inicial (que permanece vacío al teclear).
            Ensure.that(Value.of(ContactSection.nameField), equals(data.name)),
            Ensure.that(Value.of(ContactSection.emailField), equals(data.email)),
        );
    });

    it('@regression con el endpoint mockeado, el envío válido dispara la petición', async ({
        actor,
    }) => {
        await actor.attemptsTo(
            VisitTheHomepage(),
            MockContactEndpoint.toRespondWithSuccess(),
            SubmitContactForm(validContactData()),

            // El sitio envía por AJAX a sendemail.php (no navega). Verificamos
            // que el envío realmente llegó al endpoint (mockeado, sin correos).
            Wait.until(MockContactEndpoint.wasCalled(), isTrue()),
            Ensure.that(MockContactEndpoint.wasCalled(), isTrue()),
        );
    });
});
