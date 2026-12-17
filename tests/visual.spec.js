import { test, expect } from'@playwright/test';
import { HomePage } from'../pages/HomePage';

test.describe('Визуальное регресс-тестирование (Screenshots)', () => {
    test.skip(({ browserName }) => browserName !== 'chromium', 'Baseline зафиксирован (только Chromium)');
    
    test('Стабильный скриншот (шапка и контент) / светлая тема', async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'light' });
        const homePage = new HomePage(page);
        await homePage.goto();
        await page.evaluate(() => document.fonts.ready);


        await test.step('Целостность шапки (Navbar Light)', async () => {
        await expect(page.locator('nav.navbar')).toHaveScreenshot('navbar-light.png', {
            maxDiffPixelRatio: 0.02,
        });
        });

        await test.step('Целостноcть главного блока (Hero Light)', async() => {
            const githubStarsCount = page.locator('header.hero .gh-count');

            await expect(page.locator('header.hero')).toHaveScreenshot('hero-light.png', {
                mask: [githubStarsCount],
                maxDiffPixelRatio: 0.02,
            });
        });
    });

    test('Шапка в темной теме (Dark mode)', async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'dark'});
        const homePage = new HomePage(page);
        await homePage.goto();

        await page.evaluate(() => document.fonts.ready);

        await expect(page.locator('nav.navbar')).toHaveScreenshot('navbar-dark.png', {
            maxDiffPixelRatio: 0.02,
        });
        
    });
});