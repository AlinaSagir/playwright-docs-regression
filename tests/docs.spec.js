import { test, expect } from'@playwright/test';
import { DocsPage } from'../pages/DocsPage';

test.describe('Страница документации PLaywright (переключение вкладок', () => {
    test('Переключение npm / yarn / pnpm в примерах кода', async ({ page }) => {
        const docsPage = new DocsPage(page);
        await docsPage.goto();
        
        await expect(docsPage.npmTab).toHaveAttribute('aria-selected', 'true');
        await expect(page.getByText('npm init playwright@latest')).toBeVisible();

        await docsPage.yarnTab.click();
        await expect(docsPage.yarnTab).toHaveAttribute('aria-selected', 'true');
        await expect(page.getByText('yarn create playwright')).toBeVisible();

        await docsPage.pnpmTab.click();
        await expect(docsPage.pnpmTab).toHaveAttribute('aria-selected', 'true');
        await expect(page.getByText('pnpm create playwright')).toBeVisible();
    });

    test('Переключение языка на Python', async({ page }) => {
        const docsPage = new DocsPage(page);
        await docsPage.goto();

        await docsPage.switchLanguageToPython();
        await expect(page).toHaveURL(/.*\/python\/docs\/intro/);
        await expect(page.getByRole('button', { name: 'Python'})).toBeVisible();
        await expect(page.getByText('pip install pytest-playwright', { exact: true })).toBeVisible();
    });
});