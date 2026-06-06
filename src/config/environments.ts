/**
 * URLs por ambiente. Centralizar aquí evita hardcodear el host en tareas/tests
 * y permite apuntar a staging/prod con una sola variable de entorno.
 */

export const DEFAULT_BASE_URL = 'https://www.horizonteempresarial.com.mx';

export interface Environment {
    readonly name: string;
    readonly baseURL: string;
}

export const environments: Record<string, Environment> = {
    production: {
        name: 'production',
        baseURL: DEFAULT_BASE_URL,
    },
    // Placeholder para un eventual ambiente de staging.
    staging: {
        name: 'staging',
        baseURL: process.env.STAGING_URL ?? DEFAULT_BASE_URL,
    },
};

/** Resuelve el ambiente activo a partir de `BASE_URL` o `TEST_ENV`. */
export const currentBaseURL = (): string =>
    process.env.BASE_URL ??
    environments[process.env.TEST_ENV ?? 'production']?.baseURL ??
    DEFAULT_BASE_URL;
