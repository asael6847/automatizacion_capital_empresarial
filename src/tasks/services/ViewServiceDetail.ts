import { Task } from '@serenity-js/core';
import { Click, Scroll } from '@serenity-js/web';

import { SERVICE_CATEGORIES } from '../../data/expected-content';
import { ServicesSection } from '../../ui/ServicesSection';

/**
 * Task de negocio: el actor abre el detalle de la primera tarjeta de una
 * categoría de servicio (p. ej. para ver la imagen ampliada / descripción).
 */
export const ViewServiceDetail = (categoryLabel: string): Task => {
    const category = SERVICE_CATEGORIES.find((c) => c.label === categoryLabel);
    if (!category) {
        throw new Error(`Categoría de servicio desconocida: "${categoryLabel}"`);
    }
    const firstCard = ServicesSection.itemsOfCategory(category.className).first();

    return Task.where(
        `#actor abre el detalle del servicio "${categoryLabel}"`,
        Scroll.to(firstCard),
        Click.on(firstCard),
    );
};
