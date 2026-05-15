import { test, expect } from '@playwright/test';

test('search for Playwright testing on Google and verify results title', async ({ page }) => {

    // Step 1: Navigate to Google
    await page.goto('https://www.google.com');

    // Step 2: Type the search query in the search box
    await page.getByRole('combobox', { name: 'Search' }).fill('Playwright testing');

    // Step 3: Press Enter to submit the search
    await page.keyboard.press('Enter');

    // Step 4: Wait for the results page to load
    await page.waitForLoadState('domcontentloaded');

    // Step 5: Verify the results page title contains "Playwright"
    await expect(page).toHaveTitle(/Playwright/);

    //console.log('Page title:', await page.title());
});

test('radiobutton', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    //await page.locator('#male').check();
    await expect(page.locator('#male')).toBeChecked(); //return boolean value
    //await expect(await page.locator('#male').isChecked()).toBeTruthy(); //true
    
    await expect(page.locator('#female')).not.toBeChecked(); //
    await page.locator('#female').waitFor({state:'visible'});
})
