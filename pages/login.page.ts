import type { Page } from '@playwright/test';

/**
 * Page Object for the customer portal login page.
 * Holds locators and actions only; no assertions.
 */
export class LoginPage {
  constructor(private readonly page: Page) {}

  private get emailInput() {
    return this.page.getByRole('textbox', { name: 'Email' });
  }

  private get passwordInput() {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  private get signInButton() {
    return this.page.getByRole('button', { name: 'Sign in' });
  }

  async ready(): Promise<void> {
    await this.emailInput.waitFor({ state: 'visible' });
  }

  async enterEmail({ email }: { email: string }): Promise<void> {
    await this.emailInput.fill(email);
  }

  async enterPassword({ password }: { password: string }): Promise<void> {
    await this.passwordInput.click();
    await this.passwordInput.fill(password);
  }

  async clickSignIn(): Promise<void> {
    await this.signInButton.click();
  }
}
