/**
 * Baseline de accesibilidad — violaciones CRÍTICAS conocidas del sitio actual.
 *
 * Enfoque estándar de la industria: en sitios legados que aún no son 100% WCAG,
 * se fija una "línea base" de defectos conocidos para que la suite:
 *   1. NO se ponga roja de forma permanente por defectos preexistentes, y
 *   2. SÍ falle ante CUALQUIER violación crítica NUEVA (regresión).
 *
 * Estas violaciones son hallazgos REALES detectados por axe-core en el home
 * (ver el adjunto `a11y-violations.json` del reporte) y deberían corregirse:
 *   - `image-alt`             → imágenes sin texto alternativo (2 nodos).
 *   - `aria-required-children`→ un rol ARIA sin los hijos requeridos (1 nodo).
 *
 * Al corregirlas en el sitio, elimínalas de esta lista para "subir el listón".
 */
export const KNOWN_CRITICAL_A11Y_VIOLATIONS: readonly string[] = [
    'image-alt',
    'aria-required-children',
];
