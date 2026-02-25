import type { DashboardPage } from '../pages/dashboard.page';

/**
 * Dashboard flows: orchestrate POM actions for post-login journeys.
 * No selectors or direct page actions; no assertions.
 */
export async function openProfileFlow({
  dashboardPage,
}: {
  dashboardPage: DashboardPage;
}): Promise<void> {
  await dashboardPage.openMenu();
  await dashboardPage.openProfile();
}

export async function goBackFlow({
  dashboardPage,
}: {
  dashboardPage: DashboardPage;
}): Promise<void> {
  await dashboardPage.goBack();
}
