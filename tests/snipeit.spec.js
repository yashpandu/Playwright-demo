// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Industry-standard Playwright test for Snipe-IT asset creation and validation
 */
test.describe('Snipe-IT Asset Automation', () => {
  test('should create and validate a new Macbook Pro 13" asset', async ({ page }) => {
    // Step 1: Login
    await page.goto('https://demo.snipeitapp.com/login');
    await page.getByLabel('Email').fill('admin@admin.com')
    //await page.fill('#email', 'admin@admin.com');
    await page.fill('#password', 'password');
    await page.click('button[type="submit"]');
    await page.waitForURL('**/dashboard');

    // Step 2: Create a new asset
    await page.goto('https://demo.snipeitapp.com/hardware/create');
    const assetName = `Macbook Pro 13\" ${Math.random().toString(36).substring(2, 10)}`;
    await page.fill('#name', assetName);
    await page.selectOption('#status_id', '2'); // Ready to Deploy
    await page.selectOption('#model_id', '1'); // Macbook Pro 13"

    // Pick a random user from the dropdown
    const userOptions = await page.$$('#assigned_to option');
    const userIndex = Math.floor(Math.random() * (userOptions.length - 1)) + 1;
    const userValue = await userOptions[userIndex].getAttribute('value');
    await page.selectOption('#assigned_to', userValue);

    // Save asset
    await page.click('button[type="submit"]');
    await page.waitForURL('**/hardware/*');

    // Step 3: Find the asset in the list
    await page.goto('https://demo.snipeitapp.com/hardware');
    await page.fill('input[type="search"]', assetName);
    await expect(page.locator(`text=${assetName}`)).toBeVisible();

    // Step 4: Navigate to asset page and validate details
    await page.click(`a:has-text("${assetName}")`);
    await expect(page.locator('#asset-show')).toBeVisible();
    await expect(page.locator('h2')).toContainText(assetName);

    // Step 5: Validate History tab
    await page.click('#tab-history');
    await expect(page.locator('#history-table')).toContainText('Created');
  });
});
