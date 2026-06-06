import { notes, Task, Wait } from '@serenity-js/core';
import { Click, isVisible, Scroll } from '@serenity-js/web';

import type { HorizonteNotes } from '../../actors/Actors';
import { ALL_FILTER, SERVICE_CATEGORIES } from '../../data/expected-content';
import { ServicesSection } from '../../ui/ServicesSection';

/** Resuelve la etiqueta de categoría a su `data-filter` real. */
const dataFilterFor = (categoryLabel: string): string => {
    if (categoryLabel === ALL_FILTER.label) {
        return ALL_FILTER.dataFilter;
    }
    const match = SERVICE_CATEGORIES.find((c) => c.label === categoryLabel);
    if (!match) {
        throw new Error(
            `Categoría de servicio desconocida: "${categoryLabel}". ` +
                `Válidas: ${[ALL_FILTER.label, ...SERVICE_CATEGORIES.map((c) => c.label)].join(', ')}`,
        );
    }
    return match.dataFilter;
};

/**
 * Task de negocio: el actor filtra la sección de Servicios por una categoría.
 * Guarda en su notepad la categoría elegida (data aislada por test) para que
 * las Questions posteriores puedan razonar sobre la intención.
 */
export const FilterServicesBy = (categoryLabel: string): Task => {
    const dataFilter = dataFilterFor(categoryLabel);
    const button = ServicesSection.filterButton(dataFilter);

    return Task.where(
        `#actor filtra los servicios por "${categoryLabel}"`,
        Scroll.to(ServicesSection.section),
        Wait.until(button, isVisible()),
        Click.on(button),
        notes<HorizonteNotes>().set('selectedServiceFilter', categoryLabel),
    );
};
