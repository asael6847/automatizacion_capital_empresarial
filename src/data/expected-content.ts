/**
 * Textos y datos esperados del sitio, centralizados (i18n-ready).
 *
 * Verificados contra el sitio en vivo durante la exploración
 * (ver `docs/site-map.md`). Si el sitio cambia, este es el único lugar a tocar.
 */

export const SITE = {
    title: 'Capital Empresarial Horizonte',
    baseURL: 'https://www.horizonteempresarial.com.mx',
} as const;

export const MENU_ITEMS = {
    quienesSomos: 'QUIENES SOMOS',
    servicios: 'SERVICIOS Y SOLUCIONES',
    mapa: 'MAPA',
    contacto: 'CONTACTO Y VENTAS',
} as const;

/** Categorías de la sección Servicios: etiqueta visible ↔ filtro/clase. */
export const SERVICE_CATEGORIES = [
    {
        label: 'Reclutamiento de personal',
        dataFilter: '.reclutamiento',
        className: 'reclutamiento',
    },
    {
        label: 'Evaluaciones Psicométricas',
        dataFilter: '.psicometricas',
        className: 'psicometricas',
    },
    {
        label: 'Estudios Socioeconómicos',
        dataFilter: '.socioeconomicos',
        className: 'socioeconomicos',
    },
] as const;

export const ALL_FILTER = { label: 'Todo', dataFilter: '*' } as const;

export const CONTACT = {
    emails: [
        'contacto@horizonteempresarial.com.mx',
        'ventas@horizonteempresarial.com.mx',
        'reclutamiento@horizonteempresarial.com.mx',
    ],
    phones: ['52-56-44-90', '52-56-45-02'],
    address:
        'Baja California # 281 Despacho 304 Col. Ex Hipódromo Condesa C.P. 06170 CDMX',
} as const;

/** Palabras clave que deben aparecer en el Aviso de Privacidad. */
export const PRIVACY_KEYWORDS = [
    'Derechos HORIZONTE',
    'IFAI',
    'datos personales',
] as const;
