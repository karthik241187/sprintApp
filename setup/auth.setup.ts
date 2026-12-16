import {test as setup, expect } from '@playwright/test';
import path from 'path';

const auth_file = path.join(__dirname, '../.auth/admin.json');

setup('Auth Login', async({page})=>{

    await page.goto('/');
    await page.locator('#email').fill('admin@sprintflow.io');
    await page.locator('#password').fill('Admin123!');
    await page.click('#login-btn');

    await expect(page.locator('#user-badge')).toHaveText('Logged in as admin@sprintflow.io (admin)')
    await expect(await page.getByText('Sprint Board'));

    await page.context().storageState({path: auth_file})
})