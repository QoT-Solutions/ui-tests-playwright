import type { Page } from '@playwright/test';
import type { Locator } from '@playwright/test';

/**
 * Page Object for the post-login dashboard.
 * Holds locators and actions; exposes locators for test assertions (no expect in POM).
 */
export class DashboardPage {
  constructor(private readonly page: Page) {}

  private get menuButton() {
    return this.page.getByRole('button', { name: 'icon button bars' });
  }

  private get profileButton() {
    return this.page.getByTestId('profile');
  }

  private get backButton() {
    return this.page.getByRole('button', { name: 'icon button chevron-left' });
  }

  /** Locators exposed for test validations */
  get bankingLocator(): Locator {
    return this.page.getByText('Banking');
  }

  get profileLocator(): Locator {
    return this.page.getByTestId('profile');
  }

  get pageCardLocator(): Locator {
    return this.page.locator('page-card');
  }

  get payButtonLocator(): Locator {
    return this.page.getByRole('button', { name: 'Pay' });
  }

  async ready(): Promise<void> {
    await this.bankingLocator.waitFor({ state: 'visible' });
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }

  async openProfile(): Promise<void> {
    await this.profileButton.click();
  }

  async goBack(): Promise<void> {
    await this.backButton.click();
  }
}
