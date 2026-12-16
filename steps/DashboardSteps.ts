import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import DashboardPage from '../pages/DashboardPage';

const { Given, Then, Before, When } = createBdd();

let dashboardPage: DashboardPage;

Before(async ({ page }) => {
  dashboardPage = new DashboardPage(page);
});

Given('I open the SprintFlow home page', async ({ page }) => {
       dashboardPage = new DashboardPage(page)
       await dashboardPage.navigateToDashboardPage()
});

Then('I should see the Sprint Board', async ({ page }) => {
    const title = await dashboardPage.getPageTitle()
    await expect(title).toHaveText('Sprint Board')
});

Then('I should see the {string} badge for {string}',
  async ({ page }, role: string, email: string) => {
    const userBadge = await dashboardPage.getUserBadge()
    await expect(userBadge).toHaveText(`Logged in as ${email} (${role})`);
  }
);

Then(`I should see the task completion checkbox are disabled`, async ({ page }) => {
    const checkbox = await dashboardPage.taskCheckbox()
    const checkboxCount = await checkbox.count()
    for(let i =0 ; i < checkboxCount; i++)
        await expect(checkbox.nth(i)).toBeDisabled() 
});

Then(`I should see the Add Task button and Delete button is not visible`, async ({ page }) => {
    const deletebutton = await dashboardPage.deleteButton()
    const createTaskButton = await dashboardPage.CreateTaskButton()
    await expect(deletebutton).toHaveCount(0)
    await expect(createTaskButton).toBeHidden()

});

Given(`I enter {string} as input in create task title field`, async ({ page }, title: string) => {
    await dashboardPage.AddTask(title)
});

Given(`I click on create task button`, async({ page }) => {
    (await dashboardPage.CreateTaskButton()).click()
});

Then(`I should see the error message {string}`, async ({ page }, errorMsg: string) => {
    const validateErrorMsg = await dashboardPage.errorMsg()
    await expect(validateErrorMsg).toHaveText(errorMsg) // revalidate with multiple element
}); 

Then(`I see task is created sucessfully with title {string}`, async ({ page }, title: string) => {
    const validateTaskCreation = await dashboardPage.taskListItem()
    await expect(validateTaskCreation).toHaveText(title) // revalidate with multiple element
});