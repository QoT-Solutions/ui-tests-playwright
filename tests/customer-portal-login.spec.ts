import path from 'path';
import fs from 'fs';
import { test, expect } from '@playwright/test';
import { loginFlow } from '../flows/login.flow';
import { openProfileFlow, goBackFlow } from '../flows/dashboard.flow';
import type { DashboardPage } from '../pages/dashboard.page';

const testDataPath = path.join(__dirname, '../testdata/customer-portal.json');
const testData = JSON.parse(fs.readFileSync(testDataPath, 'utf-8'));
const users = testData.users as Array<{
  email: string;
  password: string;
  expectedDisplayName: string;
}>;

for (const credentials of users) {
  test(`Customer portal login and profile check for ${credentials.email}`, async ({ page }) => {
    let dashboardPage: DashboardPage;

    await test.step('Login to customer portal', async () => {
      dashboardPage = await loginFlow({ page, credentials });
    });

    await test.step('Validate post-login dashboard', async () => {
      await expect(dashboardPage!.bankingLocator).toBeVisible();
    });

    await test.step('Open profile from menu', async () => {
      await openProfileFlow({ dashboardPage: dashboardPage! });
    });

    await test.step('Validate profile section', async () => {
      await dashboardPage!.profileLocator.waitFor({ state: 'visible', timeout: 25000 });
    //   await expect(dashboardPage!.profileLocator).toBeVisible();
      await expect(dashboardPage!.pageCardLocator).toContainText(credentials.expectedDisplayName);
      await expect(dashboardPage!.pageCardLocator).toContainText(credentials.email);
    });

    await test.step('Navigate back to dashboard', async () => {
      await goBackFlow({ dashboardPage: dashboardPage! });
    });

    await test.step('Validate dashboard after back', async () => {
      await expect(dashboardPage!.payButtonLocator).toBeVisible();
    });
  });
}
