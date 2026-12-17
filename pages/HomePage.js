export class HomePage {
    constructor(page) {
        this.page = page;
        this.getStartedButton = page.getByRole('link', { name: 'Get started' });
        this.docsLink = page.getByRole('link', { name: 'Docs' });
        this.themeToggleButton = page.getByRole('button', { name: 'Switch between dark and light' });
        this.heroTitle = page.locator('h1');
        
        this.searchButton = page.getByRole('button', { name: 'Search (Control+k)' });
        this.searchInput = page.getByRole('searchbox', { name: 'Search' });
        this.clearQueryButton = page.getByRole('button', { name: 'Clear the query' });
        this.cancelSearchButton = page.getByRole('button', { name: 'Cancel' });
        this.searchResultOptions = page.getByRole('option');
    }
    async goto() {
        await this.page.goto('/');
    }

    async toggleTheme() {
        await this.themeToggleButton.click();
    }

    async openSearchByShortcut() {
        await this.searchButton.waitFor({ state: 'visible' });
        await this.page.keyboard.press('Control+k');
    }

    async searchFor(query) {
        await this.searchInput.fill(query);
    }
}