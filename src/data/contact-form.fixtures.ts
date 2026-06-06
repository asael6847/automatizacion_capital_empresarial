/**
 * Datos de prueba para el formulario de contacto.
 * Cada test debe usar su propio objeto (data aislada, sin estado compartido).
 */

export interface ContactFormData {
    name: string;
    email: string;
    message: string;
}

/** Datos válidos — usar como base y clonar por test. */
export const validContactData = (): ContactFormData => ({
    name: 'Camila QA Automation',
    email: 'camila.qa@example.com',
    message:
        'Hola, me interesa conocer más sobre sus servicios de reclutamiento. ' +
        'Este es un mensaje de prueba automatizada (Screenplay + Playwright).',
});

/** Variantes inválidas para probar validaciones. */
export const invalidContactData = {
    allEmpty: (): ContactFormData => ({ name: '', email: '', message: '' }),
    badEmail: (): ContactFormData => ({
        name: 'Camila QA',
        email: 'correo-sin-arroba',
        message: 'Mensaje con email inválido.',
    }),
    onlyName: (): ContactFormData => ({
        name: 'Camila QA',
        email: '',
        message: '',
    }),
} as const;
