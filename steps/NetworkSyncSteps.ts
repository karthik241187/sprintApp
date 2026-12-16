import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import DashboardPage from '../pages/DashboardPage';

const { Given, Then, Before, When } = createBdd();

let dashboardPage: DashboardPage;

Before(async ({ page }) => {
  dashboardPage = new DashboardPage(page);
});

Given(
  'the task sync API is mocked to return status {int} with message {string}',
  async ({ page }, status: number, apiMessage: string) => {
    await page.route('**/api/tasks/sync', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          status,
          contentType: 'application/json',
          body: JSON.stringify({ status: apiMessage }),
        });
      } else {
        await route.continue();
      }
    });
  }
);

When(`I trigger the task sync`, async () => {
    await dashboardPage.triggerSyncButton()
    // [When] Describes the action or event that triggers the scenario.
});

Then('I should see the sync status message {string}', async ({}, uiMessage: string) => {
  await expect(dashboardPage.getSyncStatusMessage(uiMessage)).toBeVisible();
});