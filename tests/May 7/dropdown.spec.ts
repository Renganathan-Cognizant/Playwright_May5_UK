import {test} from '@playwright/test'

test ("static dropdown", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    // page.locator().

    await page.locator("#country").selectOption({label:'India'}); //label with visible text

    await page.locator("#country").selectOption('India'); //visible text


    await page.locator("#country").selectOption('india'); //by default -value attr

    await page.locator('#country').selectOption({value:'india'});

    
    await page.locator("#country").selectOption({index:9})// indexing starts from 0

    await page.selectOption("#country", "India")
    await page.waitForTimeout(5000)
})

test("multi dropdown", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#colors").scrollIntoViewIfNeeded();
    
    await page.selectOption("#colors", ["Blue","Red"])
    await page.waitForTimeout(5000)
})

/*
 * ─────────────────────────────────────────────────────────────────────────────
 * HIDDEN DROPDOWN – What is it?
 * ─────────────────────────────────────────────────────────────────────────────
 * A "hidden dropdown" is NOT a native <select> element.
 * It is a custom UI component (built with <div>, <ul>, <li>, <span>, etc.)
 * that LOOKS like a dropdown but is hidden in the DOM until you CLICK the
 * trigger element.  selectOption() does NOT work on these – you must:
 *   1. Click the trigger to open the list.
 *   2. Locate the desired option inside the revealed list.
 *   3. Click that option.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * HOW TO GET SELECTORS VIA CHROME DEV TOOLS
 * ─────────────────────────────────────────────────────────────────────────────
 * Step 1 – Open the page in Chrome and press F12 (or Right-click → Inspect).
 *
 * Step 2 – Click the dropdown TRIGGER on the page so the list OPENS.
 *          (Important! The list items only appear in the DOM when it is open.)
 *
 * Step 3 – In the Elements panel, hover over nodes until the desired option
 *          is highlighted on the page.
 *
 * Step 4 – Right-click the node → Copy → choose one of:
 *          • "Copy selector"       → gives a CSS selector  e.g. div.oxd-select-text
 *          • "Copy XPath"          → gives an absolute XPath
 *          • "Copy full XPath"     → gives the full path from <html>
 *
 * Step 5 – Alternatively, use the DevTools Console to test a selector live:
 *          CSS  : document.querySelectorAll('[role="listbox"] > div > span')
 *          XPath: $x("//label[text()='Job Title']")
 *          This lets you verify the selector returns the right nodes BEFORE
 *          putting it into Playwright.
 *
 * Step 6 – Use Playwright's built-in inspector for an even easier workflow:
 *          npx playwright codegen https://opensource-demo.orangehrmlive.com/
 *          It records your clicks and generates selectors automatically.
 * ─────────────────────────────────────────────────────────────────────────────
 */

test("hidden dropdown - select Job Title on OrangeHRM", async ({ page }) => {

    // ── 1. Navigate and log in ────────────────────────────────────────────────
    await page.goto("https://opensource-demo.orangehrmlive.com/");
    await page.locator('[name="username"]').fill("Admin");
    await page.locator('[type="password"]').fill("admin123");
    await page.locator('[type="submit"]').click();
    await page.pause();
    // ── 2. Go to PIM → Add Employee (where the Job Title hidden dropdown lives)
    //      Selector obtained via DevTools: hover over the nav item → Copy selector
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Add Employee' }).click();

    // ── 3. Click the "Job Title" dropdown TRIGGER to reveal the hidden list ───
    //      How to get this selector:
    //        • Open DevTools → click the trigger on screen
    //        • In Elements panel the <div class="oxd-select-text"> node lights up
    //        • Right-click → Copy → Copy selector
    await page.locator("(//label[text()='Job Title']/following::div[contains(@class,'oxd-select-text--after')])[1]").click();

    // ── 4. Wait for the listbox to appear in the DOM ──────────────────────────
    //      Right-click the open <ul role="listbox"> → Copy selector
    await page.waitForSelector('[role="listbox"]');

    // ── 5. Collect all <span> options inside the listbox ─────────────────────
    //      Tested in DevTools Console with:
    //        document.querySelectorAll('[role="listbox"] > div > span')
    const options = page.locator('[role="listbox"] > div > span');
    const count = await options.count();
    console.log(`Total Job Title options found: ${count}`);

    // ── 6. Loop and click the matching option ─────────────────────────────────
    const targetOption = "Chief Financial Officer";
    let found = false;

    for (let i = 0; i < count; i++) {
        const text = await options.nth(i).textContent();
        console.log(`Option ${i}: ${text?.trim()}`);

        if (text?.trim() === targetOption) {
            await options.nth(i).click();
            found = true;
            break;
        }
    }

    if (!found) {
        throw new Error(`Option "${targetOption}" was not found in the dropdown`);
    }

    // ── 7. Assert the selected value is visible ───────────────────────────────
    await page.locator("(//label[text()='Job Title']/following::div[contains(@class,'oxd-select-text-input')])[1]")
        .waitFor({ state: 'visible' });

    console.log(`Successfully selected: ${targetOption}`);
    await page.waitForTimeout(3000);
});