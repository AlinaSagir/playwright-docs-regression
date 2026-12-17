export class ArchivePage {
    constructor(page) {
        this.page = page;
        this.archiveUrl = 'https://web.archive.org/web/20241214014623id_/https://playwright.dev/';

        this.heroTitle = page.locator('h1');
        this.getStartedButton = page.getByRole('link', { name: 'Get started' });
        this.docsLink = page.getByRole('link', { name: 'Docs', exact: true });
        this.apiLink = page.getByRole('link', { name: 'API', exact: true });
        this.githubStarsBadge = page.locator('.gh-count');
    }

    async goto() {
        await this.page.goto(this.archiveUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
    }
}