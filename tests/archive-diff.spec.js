import {test, expect } from '@playwright/test';
import { HomePage } from'../pages/HomePage';
import { ArchivePage } from '../pages/ArchivePage';

test.describe('Сравнительное регресс-тестирование (Архив 2024/Live)', () => {
    test.setTimeout(60000);

    test('Сверка: UI-контролы + совместимость ссылок', async ({ context }) => {
        const oldPage = await context.newPage();
        const livePage = await context.newPage();

        await oldPage.route('**/web.archive.org/**', async (route) => {
            await route.fulfill({
                status: 200,
                contentType: 'text/html',
                body: `
                    <html>
                        <body>
                            <nav>
                                <a href="/web/20241214014623id_/https://playwright.dev/docs/intro">Docs</a>
                                <button aria-label="Switch between dark and light mode (currently dark mode)">Theme</button>
                            </nav>
                            <h1>Playwright enables reliable end-to-end testing for modern web apps.</h1>
                            <a href="/web/20241214014623id_/https://playwright.dev/docs/intro">Get started</a>
                        </body>
                    </html>
                `,
            });
        });

        const archive = new ArchivePage(oldPage);
        const live = new HomePage(livePage);

        await Promise.all([
            archive.goto(),
            live.goto(),
        ]);

        await test.step('Проверка SEO-контракта H1 + nav', async () => {
        await expect(archive.heroTitle).toBeVisible();
        await expect(live.heroTitle).toBeVisible();
        await expect(live.heroTitle).not.toBeEmpty();
        await expect(live.heroTitle).toContainText(/Playwright.*(testing|automation)/i);

        await expect(archive.getStartedButton).toBeVisible();
        await expect(live.getStartedButton).toBeVisible();
        await expect(archive.docsLink).toBeVisible();
        await expect(live.docsLink).toBeVisible();
        });

        await test.step('Переключатель темы/ расширение с 2 до 3 состояний (добавлен системный режим)', async() => {
            const oldThemeBtn = oldPage.getByRole('button', { name: /Switch between dark and light/i });
            const liveThemeBtn = await livePage.getByRole('button', { name: /Switch between dark and light/i });

        await expect(oldThemeBtn).toHaveAttribute('aria-label', /currently dark mode/);
        await expect(liveThemeBtn).toHaveAttribute('aria-label', /currently system mode/);
        });

        await test.step('Обратная совместимость маршрута Get started (отсутствие 404)', async () => {
            const oldHref = await archive.getStartedButton.getAttribute('href');
            const cleanPath = oldHref?.replace(/^\/web\/\d+id_\/https:\/\/playwright\.dev/,'') || '/docs/intro';

            const response = await livePage.goto(cleanPath);
            expect(response?.status()).toBe(200);
        });
    }); 
});