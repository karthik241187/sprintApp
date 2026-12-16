import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
const { Given, When, Then, } = createBdd();
import LoginPage from '../pages/LoginPage';

let loginPage: LoginPage;

Given(`I open the login page`, async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
});

When(`I sign in with invalid {string} and invalid {string}`, async ({ page }, email: string, password: string) => {
    await loginPage.enterUsername(email);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton(); 
});

Then(`I should see error message`, async ({ page }) => {
    const errorMessage = await loginPage.getErrorMessage();
    await expect(errorMessage).toBe('Invalid email or password');
});

When(`I sign in with {string} and {string}`, async ({ page }, email: string, password: string) => {
    await loginPage.enterUsername(email);
    await loginPage.enterPassword(password);
    await loginPage.clickLoginButton(); 
});

Then(`I reload the page`, async ({ page }) => {
    await page.reload();
});