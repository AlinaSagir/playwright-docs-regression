import { test, expect, devices } from'@playwright/test';
import { HomePage } from'../pages/HomePage';

test.use({ ...devices['Pixel 7'] });

test.describe('Адаптивная мобильная версия (iPhone 13)', () => {
    test('Меню навигации сворачивается и открывается по клику', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.goto();

        await expect(homePage.docsLink).toBeHidden();

        const burgerButton = page.getByRole('button', { name: /Toggle navigation bar/i });
        await expect(burgerButton).toBeVisible();

        await burgerButton.click();
        await expect(homePage.docsLink).toBeVisible();
    });
});