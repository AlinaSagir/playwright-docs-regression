import { test, expect } from'@playwright/test';
import { HomePage } from'../pages/HomePage';

test.describe('Главная страница PLaywright', () => { 
    let homePage;

    test.beforeEach(async ({ page }) => {
        homePage = new HomePage(page);
        await homePage.goto();
    });

    test('Смена темы (Light/Dark)', async ({ page }) => {
        const html = page.locator('html');

        await homePage.toggleTheme();
        await expect(html).toHaveAttribute('data-theme', 'light');

        await homePage.toggleTheme();
        await expect(html).toHaveAttribute('data-theme', 'dark');
    });

    test('Переход в раздел документации по кнопке "Get started"', async ({ page }) => {
        await homePage.getStartedButton.click();
        await expect(page).toHaveURL(/.*docs\/intro/);
        await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
    });

    test('Поиск по документации через Ctrl+k', async ({ page }) => {
        await homePage.openSearchByShortcut();
        await expect(homePage.searchInput).toBeVisible();

        await homePage.searchFor('storageState');
        await homePage.searchResultOptions.filter({ hasText: 'Storage state' }).first().click();

        await expect(page).toHaveURL(/.*storage/);
        await expect(page.getByRole('heading', { name: 'Storage state' })).toBeVisible();
    });

    test('Открытие поиска кнопкой, очистка запроса и закрытие (крестик и Escape)', async() => {
        await homePage.searchButton.click();
        await expect(homePage.searchInput).toBeVisible();

        await homePage.searchFor('test');
        await homePage.clearQueryButton.click();
        await expect(homePage.searchInput).toBeEmpty();

        await homePage.cancelSearchButton.click();
        await expect(homePage.searchInput).toBeHidden();

        await homePage.searchButton.click();
        await expect(homePage.searchInput).toBeVisible();
        await homePage.searchInput.press('Escape');
        await expect(homePage.searchInput).toBeHidden();

    });

    test('Навигация в поиске с помощью клавиатуры (ArrowDown, Enter)', async({ page }) => {
        await homePage.searchButton.click();
        await homePage.searchFor('Writing tests');

        await expect(homePage.searchResultOptions.first()).toBeVisible();

        await homePage.searchInput.press('ArrowDown');
        await homePage.searchInput.press('Enter');

        await expect(page).toHaveURL(/.*writing-tests/);
    });
});