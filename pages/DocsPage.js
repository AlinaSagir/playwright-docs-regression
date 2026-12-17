export class DocsPage {
    constructor(page) {
        this.page = page;

        this.npmTab = this.page.getByRole('tab', { name: 'npm' }).first();
        this.yarnTab = this.page.getByRole('tab', { name: 'yarn' }).first();
        this.pnpmTab = this.page.getByRole('tab', { name: 'pnpm' }).first();
    
        this.languageDropdown = this.page.getByRole('button', { name: 'Node.js' });
        this.pythonLanguageLink = this.page.getByRole('link', { name:'Python' });
    }

    async goto() {
        await this.page.goto('/docs/intro');
    }

    async switchLanguageToPython() {
        await this.languageDropdown.hover();
        await this.pythonLanguageLink.click();
    }
}