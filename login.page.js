// pages/login.page.js
const { expect } = require('@playwright/test');

class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.inputEmail    = page.locator('input[placeholder="Enter your company email here"]');
    this.inputPassword = page.locator('input[placeholder="Enter your password"]');
    this.btnSignIn     = page.locator('button:has-text("Sign In")')
    this.dropdownSignOut = page.locator('#navbar > div > div.flex.items-center.space-x-1 > div > div.relative > button');
    this.btnLogout = page.locator('button:has-text("Sign Out")');
  }

  async goto() {
    await this.page.goto('https://hris.kantorku.id/sign-in');
  }

  /**
   * @param {string} email
   * @param {string} password
   */
  async login(email, password) {
    await this.inputEmail.waitFor({ state: 'visible', timeout: 1000 });
    await this.inputEmail.fill(email);
    await this.page.waitForTimeout(2000);
    await this.inputPassword.waitFor({ state: 'visible', timeout: 1000 });
    await this.inputPassword.fill(password);
    await this.page.waitForTimeout(2000);
    await this.btnSignIn.waitFor({ state: 'visible', timeout: 1000 });
    await this.btnSignIn.click();
    const successHeading = this.page.locator('h1:has-text("Hello, Quality Assurance 👋")');
    const errorEmailNotRegistered = this.page.getByText('Company email is not registered. Choose Sign Up to create a new account');
    const errorPasswordNotMatch   = this.page.getByText('Password does not match');
    const errorEmptyState = this.page.getByText('Please enter your email');

    const timeout   = 10000;
    const startTime = Date.now();

    while (true) {
      // Success login
      if (await successHeading.isVisible({ timeout: 5000 })) {
        await this.dropdownSignOut.click();
        await this.btnLogout.click();
        await this.page.waitForTimeout(5000);
        return { status: 'success' };
      }
      // Email not registered
      if (await errorEmailNotRegistered.isVisible({ timeout: 5000 })) {
        const msg = await errorEmailNotRegistered.textContent();
        return { status: 'failure', reason: 'email_not_registered', message: msg };
      }
      // Pw Doesn't match
      if (await errorPasswordNotMatch.isVisible({ timeout: 5000 })) {
        const msg = await errorPasswordNotMatch.textContent();
        return { status: 'failure', reason: 'password_not_match', message: msg };
      }

      // Empty State mandatory
      if (await errorEmptyState.isVisible({ timeout: 5000 })) {
        const msg = await errorEmptyState.textContent();
        return { status: 'failure', reason: 'mandatory_field', message: msg };
      }
    }
  }
}
module.exports = { LoginPage };