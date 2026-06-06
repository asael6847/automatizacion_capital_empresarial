import { By, PageElement, PageElements } from '@serenity-js/web';

/**
 * Locators de la sección "Servicios y Soluciones" (`#portfolio`).
 *
 * El sitio usa un filtro de portafolio tipo Isotope: botones con `data-filter`
 * y tarjetas `.portfolio-item` que llevan una clase de categoría. Al filtrar,
 * las tarjetas que no corresponden se ocultan (display:none), por lo que las
 * Questions deben contar SOLO las visibles.
 *
 * Categorías reales (data-filter → clase de la tarjeta):
 *   "*"               → todas
 *   ".reclutamiento"  → Reclutamiento de personal
 *   ".psicometricas"  → Evaluaciones Psicométricas
 *   ".socioeconomicos"→ Estudios Socioeconómicos
 */
export class ServicesSection {
    static readonly section = PageElement.located(By.css('#portfolio')).describedAs(
        'la sección de servicios',
    );

    static readonly filterBar = PageElement.located(
        By.css('.portfolio-filter'),
    ).describedAs('la barra de filtros de servicios');

    /** Todos los botones de filtro. */
    static readonly filterButtons = PageElements.located(
        By.css('.portfolio-filter a[data-filter]'),
    ).describedAs('los botones de filtro de servicios');

    /** Localiza el botón de filtro por su valor `data-filter` (selector estable). */
    static filterButton = (dataFilter: string) =>
        PageElement.located(
            By.css(`.portfolio-filter a[data-filter="${dataFilter}"]`),
        ).describedAs(`el botón de filtro "${dataFilter}"`);

    /** Todas las tarjetas de servicio (incluye ocultas tras filtrar). */
    static readonly allItems = PageElements.located(
        By.css('.portfolio-item'),
    ).describedAs('todas las tarjetas de servicio');

    /** Tarjetas de una categoría concreta por su clase. */
    static itemsOfCategory = (categoryClass: string): PageElements =>
        PageElements.located(By.css(`.portfolio-item.${categoryClass}`));

    /** Títulos visibles de cada tarjeta de servicio. */
    static readonly itemTitles = PageElements.located(
        By.css(
            '.portfolio-item h3, .portfolio-item .portfolio-title, .portfolio-item h2',
        ),
    ).describedAs('los títulos de los servicios');
}
