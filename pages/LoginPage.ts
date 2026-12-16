import { Page} from '@playwright/test';

class LoginPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToLoginPage() {
        await this.page.goto('/');
    }

    async enterUsername(username: string) {
        await this.page.locator('#email').fill(username);
    }

    async enterPassword(password: string) {
        await this.page.locator('#password').fill(password);
    }

    async clickLoginButton() {
        await this.page.click('#login-btn');
    }

    async getErrorMessage() {
        return await this.page.getByRole('alert').textContent();
    }

    async pageReload() {
        await this.page.reload();
    }
}

export default LoginPage;