/**
 * Catálogo de dispositivos/navegadores soportados por la suite.
 * Se referencia desde `playwright.config.ts` (projects) y documenta la matriz
 * de compatibilidad que cubre la regresión nocturna.
 */
export const supportedBrowsers = [
    { project: 'chromium', device: 'Desktop Chrome', kind: 'desktop' },
    { project: 'firefox', device: 'Desktop Firefox', kind: 'desktop' },
    { project: 'webkit', device: 'Desktop Safari', kind: 'desktop' },
    { project: 'mobile-chrome', device: 'Pixel 5', kind: 'mobile' },
    { project: 'mobile-safari', device: 'iPhone 13', kind: 'mobile' },
] as const;

export type SupportedBrowser = (typeof supportedBrowsers)[number]['project'];

/** Viewport canónico para los snapshots visuales (debe ser determinista). */
export const VISUAL_VIEWPORT = { width: 1280, height: 720 } as const;
