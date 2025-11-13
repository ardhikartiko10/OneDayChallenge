import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import loginData from '../data/loginData.json';

loginData.forEach((data, index) => {
  const emailKey = `email${index + 1}`
  const passwordKey = `password${index + 1}`;

  test(`Login #${index + 1} with ${data[emailKey]} — expect success: ${data.expectSuccess}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    console.log(`Attempting login with email: ${data[emailKey]}, password: ${data[passwordKey]}`);

    if (!data[emailKey] || !data[passwordKey]) {
      throw new Error(`Email or password is undefined for key: ${emailKey} or ${passwordKey}`);
    }

    await loginPage.login(data[emailKey], data[passwordKey]);
    if (data.expectSuccess) {
      await expect(page).toHaveURL(/dashboard|home/); // Change to match your actual successful login URL
    }
  });
});