import { test, expect } from'@playwright/test';
import { HomePage } from'../pages/HomePage';

test.describe('Перехват и мокирование сетевых запросов (page.route)', () => {
    test('Отображение пустого результата поиска при пустом ответе от сервера Algolia', async ({ page }) => {
        const homePage = new HomePage(page);

        await page.route('**/*algolia*/**/queries*', async(route) => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    results: [{ hits: [], nbHits: 0, page: 0, nbPages: 0, hitsPerPage: 20 }],
                }),
            });
        });

        await homePage.goto();
        await homePage.searchButton.click();

        await homePage.searchFor('Playwright');

        await expect(page.getByText(/No results found for/i)).toBeVisible();
    });

    test('Обработка сбоя сети при поиске (имитация падения сервера Algolia)', async ({ page }) => {
        const homePage = new HomePage(page);

        await page.route('**/*algolia*/**/queries', async (route) => {
            await route.abort('failed');
        });

        await homePage.goto();
        await homePage.searchButton.click();
        await homePage.searchFor('Playwright');

        await expect(homePage.searchInput).toBeVisible();
        await expect(homePage.searchResultOptions).toHaveCount(0);
    });

    test('Проверка реального сетевого ответа 200 OK при поиске', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.goto();
        await homePage.searchButton.click();

        const responcePromise = page.waitForResponse(
            (response) => response.url().includes('algolia') && response.status() === 200
        );

        await homePage.searchFor('locator');
        const response = await responcePromise;

        expect(response.ok()).toBeTruthy();
    });
});