import { Task, Wait } from '@serenity-js/core';
import { Click, isVisible, Scroll } from '@serenity-js/web';

import { Footer } from '../../ui/Footer';

/**
 * Task de negocio: el actor abre el Aviso de Privacidad (modal de Bootstrap)
 * desplazándose primero hasta el enlace y luego abriéndolo, esperando a que
 * el contenido del modal sea visible.
 */
export const OpenPrivacyPolicy = (): Task =>
    Task.where(
        `#actor abre el Aviso de Privacidad`,
        Scroll.to(Footer.privacyLink),
        Click.on(Footer.privacyLink),
        // Esperamos al contenedor del modal (ocupa todo el viewport). El
        // `.modal-body` es más alto que la pantalla y su centro geométrico
        // queda fuera del viewport, lo que confundiría al check de visibilidad.
        Wait.until(Footer.privacyModal, isVisible()),
    );
