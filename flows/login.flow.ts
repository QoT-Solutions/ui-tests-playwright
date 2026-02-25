import type { Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { urls } from '../config/urls';

export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Login flow: navigate to portal, sign in with credentials, return dashboard page.
 * Business logic only; no selectors or direct page actions.
 */
export async function loginFlow({
  page,
  credentials,
  baseUrl = urls.customerPortal,
}: {
  page: Page;
  credentials: LoginCredentials;
  baseUrl?: string;
}): Promise<DashboardPage> {
  await page.goto(baseUrl);

  const loginPage = new LoginPage(page);
  await loginPage.ready();
  await loginPage.enterEmail({ email: credentials.email });
  await loginPage.enterPassword({ password: credentials.password });
  await loginPage.clickSignIn();

  const dashboardPage = new DashboardPage(page);
  await dashboardPage.ready();
  return dashboardPage;
}
