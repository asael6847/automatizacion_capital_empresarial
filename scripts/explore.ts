/* eslint-disable no-console */
/**
 * Script exploratorio (Fase 2).
 *
 * Abre el sitio bajo prueba, toma capturas de cada sección y vuelca un resumen
 * de los selectores/elementos relevantes. Sirve para (re)descubrir la estructura
 * real del DOM antes de hardcodear selectores en `src/ui/`.
 *
 * Uso:  npm run explore
 */
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

import { chromium } from '@playwright/test';

const BASE_URL = process.env.BASE_URL ?? 'https://www.horizonteempresarial.com.mx';
const OUT_DIR = join(process.cwd(), 'reports', 'exploration');

const sections = [
    { id: '#slider', name: 'hero-slider' },
    { id: '#services', name: 'quienes-somos' },
    { id: '#portfolio', name: 'servicios' },
    { id: '#pricing', name: 'mapa' },
    { id: '#about-us', name: 'contacto' },
    { id: '#footer', name: 'footer' },
];

async function main(): Promise<void> {
    await mkdir(OUT_DIR, { recursive: true });

    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

    console.log(`→ Navegando a ${BASE_URL}`);
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });

    console.log(`→ Título: ${await page.title()}`);
    await page.screenshot({ path: join(OUT_DIR, 'full-page.png'), fullPage: true });

    for (const section of sections) {
        const locator = page.locator(section.id);
        if ((await locator.count()) > 0) {
            await locator.scrollIntoViewIfNeeded().catch(() => undefined);
            await locator
                .screenshot({ path: join(OUT_DIR, `${section.name}.png`) })
                .catch((error) => console.warn(`  ! ${section.name}: ${String(error)}`));
            console.log(`  ✓ ${section.name} (${section.id})`);
        } else {
            console.warn(`  ✗ Sección no encontrada: ${section.id}`);
        }
    }

    const menuLinks = await page.$$eval('nav.navbar a', (links) =>
        links.map((l) => ({
            text: (l.textContent ?? '').trim(),
            href: (l as HTMLAnchorElement).getAttribute('href'),
        })),
    );
    console.log('→ Enlaces del menú:', JSON.stringify(menuLinks, null, 2));

    const filters = await page.$$eval('.portfolio-filter a[data-filter]', (links) =>
        links.map((l) => ({
            text: (l.textContent ?? '').trim(),
            filter: l.getAttribute('data-filter'),
        })),
    );
    console.log('→ Filtros de servicios:', JSON.stringify(filters, null, 2));

    await browser.close();
    console.log(`✔ Capturas guardadas en ${OUT_DIR}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
