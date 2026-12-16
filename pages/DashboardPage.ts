import { Page, expect } from "@playwright/test";

class Dashboardpage {

    private page;
    constructor(page: Page){
        this.page = page;
    }

    async navigateToDashboardPage() {
        await this.page.goto('/')
    }

    async getPageTitle() {
        await this.page.waitForLoadState();
        return await this.page.getByRole('heading', { name: 'Sprint Board' })
    }

    async getUserBadge() {
        return await this.page.locator('#user-badge')
    }

    async taskCheckbox() {
        return this.page.getByRole('listitem').getByRole('checkbox')
    }

    async deleteButton() {
        return this.page.locator('.danger')
    }

    async CreateTaskButton() {
        return this.page.getByRole('button', {name: 'Create Task'})
    }

    async AddTask(taskName:string) {
        await this.page.locator('#task-title').fill(taskName)
    }

    async errorMsg() {
        return this.page.getByRole('alert')
    }

    async taskListItem() {
        return  this.page.getByRole('listitem')
    }

    async triggerSyncButton() {
        this.page.locator('#sync-btn').click()
    }

    getSyncStatusMessage(expectedText: string) {
        return this.page.getByText(expectedText);
    }
}

export default Dashboardpage