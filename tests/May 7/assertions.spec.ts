import { test, expect } from '@playwright/test';

// ============================================================
//  PLAYWRIGHT ASSERTIONS - BEGINNER FRIENDLY GUIDE
// ============================================================

// ----------------------------------------------------------
//  WHAT ARE ASSERTIONS?
// ----------------------------------------------------------
// Assertions are checks/validations you put in your test to
// VERIFY that the web page is behaving as expected.
//
// Think of it like this:
//   You go to a website → do some action → then CHECK the result.
//   That "check" is the assertion.
//
// Syntax: expect(locator).<assertionMethod>()
//
// Example: expect(page.locator('h1')).toBeVisible()
//          ↑ expect  ↑ what to check   ↑ what you expect

// ----------------------------------------------------------
//  WHY ARE ASSERTIONS IMPORTANT?
// ----------------------------------------------------------
// Without assertions, your test has NO VERIFICATION.
// It would just click and type things without checking if it worked.
//
// Assertions make your test MEANINGFUL:
//   ✅ Test PASSES  → the page is working correctly
//   ❌ Test FAILS   → something is broken on the page


// ----------------------------------------------------------
//  AUTO-WAITING IN PLAYWRIGHT ASSERTIONS
// ----------------------------------------------------------
// Playwright is SMART! When you use expect() with a locator,
// Playwright automatically WAITS for the condition to be true.
//
// Default wait time = 5 seconds (configurable in playwright.config.ts)
//
// This means:
//   ❌ You DON'T need: await page.waitForTimeout(3000)
//   ✅ Playwright waits automatically until the assertion passes
//
// This is called "Auto-Retrying Assertions" — Playwright keeps
// checking the condition until it passes or times out.


// ============================================================
//  COMMON ASSERTIONS WITH REAL EXAMPLES
// ============================================================

// ----------------------------------------------------------
// 1️⃣  toBeVisible() — checks if an element is visible on the page
// ----------------------------------------------------------
test('toBeVisible - check if element is visible', async ({ page }) => {
    await page.goto('https://letcode.in/button');

    // Locate the button
    const button = page.locator('#home'); // home button

    // ASSERT: The button should be visible to the user
    await expect(button).toBeVisible();
    // ✅ If button is visible  → test passes
    // ❌ If button is hidden   → test fails with a clear error message

    console.log('✅ Button is visible on the page');
});


// ----------------------------------------------------------
// 2️⃣  toHaveText() — checks if element has EXACT text
// ----------------------------------------------------------
test('toHaveText - check exact text of an element', async ({ page }) => {
    await page.goto('https://letcode.in/button');

    const button = page.locator('#home');

    // ASSERT: The button text should be exactly "Home"
    await expect(button).toHaveText('Home');
    // ✅ Text is exactly "Home"  → test passes
    // ❌ Text is "home" or "HOME" or "Home Page" → test FAILS
    // NOTE: toHaveText() is CASE-SENSITIVE and checks EXACT match

    console.log('✅ Button has exact text: Home');
});


// ----------------------------------------------------------
// 3️⃣  toContainText() — checks if element CONTAINS some text
// ----------------------------------------------------------
test('toContainText - check if element contains partial text', async ({ page }) => {
    await page.goto('https://letcode.in/button');

    const button = page.locator('#home');

    // ASSERT: The button text should CONTAIN the word "Hom"
    await expect(button).toContainText('Hom'); // partial match ✅
    // ✅ Element contains "Hom" in its text → test passes
    // This is useful when you only want to check part of the text
    // Example: "Welcome, John!" → toContainText("Welcome") ✅

    console.log('✅ Button contains the partial text: Hom');

    // DIFFERENCE between toHaveText vs toContainText:
    // toHaveText('Home')    → text must be exactly "Home"
    // toContainText('Hom')  → text just needs to contain "Hom" anywhere
});


// ----------------------------------------------------------
// 4️⃣  toBeEnabled() — checks if a button/input is NOT disabled
// ----------------------------------------------------------
test('toBeEnabled - check if element is enabled (clickable)', async ({ page }) => {
    await page.goto('https://letcode.in/button');

    // This button is initially DISABLED and becomes enabled after some time
    const editButton = page.locator('#isDisabled');

    // ASSERT: Element should be enabled (not grayed out)
    await expect(editButton).toBeEnabled();
    // ✅ Element is enabled  → test passes
    // ❌ Element is disabled → test fails

    // OPPOSITE: toBeDisabled() — checks if element IS disabled
    // await expect(editButton).toBeDisabled();

    console.log('✅ Button is enabled and can be clicked');
});


// ============================================================
//  REAL-TIME EXAMPLE — Full Login Flow with Assertions
// ============================================================
test('Real example - form fill with assertions', async ({ page }) => {
    await page.goto('https://letcode.in/edit');

    // Fill the input field
    const inputField = page.locator('#fullName');
    await inputField.fill('Playwright Test');

    // ASSERT 1: Input field should be visible
    await expect(inputField).toBeVisible();

    // ASSERT 2: Input should have the value we just typed
    await expect(inputField).toHaveValue('Playwright Test');

    // ASSERT 3: Input field should be enabled
    await expect(inputField).toBeEnabled();

    console.log('✅ All assertions passed on the form');
});


// ============================================================
//  ❌ WRONG vs ✅ CORRECT APPROACH
// ============================================================

test('Wrong vs Correct approach', async ({ page }) => {
    await page.goto('https://letcode.in/button');

    const button = page.locator('#home');

    // ❌ WRONG: Using a hard-coded wait before checking
    // await page.waitForTimeout(3000); // Don't do this!
    // const text = await button.textContent(); // unreliable
    // if (text !== 'Home') throw new Error('Wrong text!'); // manual check - bad practice

    // ✅ CORRECT: Use Playwright's built-in assertions
    // Playwright will AUTO-WAIT up to 5 seconds for this to be true
    await expect(button).toHaveText('Home'); // clean, reliable, auto-waits

    // ❌ WRONG: Not using await with expect
    // expect(button).toBeVisible(); // Missing await! Test may give false pass

    // ✅ CORRECT: Always use await with expect for locator assertions
    await expect(button).toBeVisible(); // correct ✅
});


// ============================================================
//  ⚠️ COMMON MISTAKES BEGINNERS MAKE
// ============================================================

test('Common mistakes - awareness test', async ({ page }) => {
    await page.goto('https://letcode.in/button');

    // ─────────────────────────────────────────────────────
    // MISTAKE 1: Forgetting "await" before expect()
    // ─────────────────────────────────────────────────────
    // ❌ expect(page.locator('#home')).toBeVisible();   // No await = unreliable
    // ✅ await expect(page.locator('#home')).toBeVisible(); // Always await!

    await expect(page.locator('#home')).toBeVisible(); // ✅

    // ─────────────────────────────────────────────────────
    // MISTAKE 2: Using toHaveText() when you only need partial match
    // ─────────────────────────────────────────────────────
    // ❌ await expect(page.locator('#home')).toHaveText('Hom'); // FAILS - not exact match
    // ✅ await expect(page.locator('#home')).toContainText('Hom'); // PASSES - partial match

    await expect(page.locator('#home')).toContainText('Hom'); // ✅

    // ─────────────────────────────────────────────────────
    // MISTAKE 3: asserting on wrong locator (no element found)
    // ─────────────────────────────────────────────────────
    // ❌ await expect(page.locator('#wrongId')).toBeVisible(); // Fails - element not found
    // ✅ Make sure your locator (CSS, ID, name) is correct first

    // ─────────────────────────────────────────────────────
    // MISTAKE 4: Using .textContent() instead of assertion
    // ─────────────────────────────────────────────────────
    // ❌ const text = await page.locator('#home').textContent();
    //    expect(text).toBe('Home'); // This does NOT auto-wait — may be flaky!
    //
    // ✅ await expect(page.locator('#home')).toHaveText('Home'); // Auto-waits ✅
});


// ============================================================
//  ✅ BEST PRACTICES FOR PLAYWRIGHT ASSERTIONS
// ============================================================

// 1. ALWAYS use "await" before expect() with locators
//    → await expect(locator).toBeVisible()

// 2. PREFER Playwright assertions over manual checks
//    → Use toHaveText() instead of textContent() + manual compare

// 3. USE toContainText() for partial matches
//    → toHaveText() for exact matches

// 4. AVOID page.waitForTimeout() before assertions
//    → Playwright auto-waits, so it's unnecessary and slow

// 5. USE meaningful locators (id, aria-label, data-testid)
//    → Avoid fragile locators like nth-child or complex CSS paths

// 6. ADD assertion messages for better failure output
//    → await expect(button, 'Home button should be visible').toBeVisible()

test('Best practice - assertion with custom message', async ({ page }) => {
    await page.goto('https://letcode.in/button');

    const button = page.locator('#home');

    // Custom message is shown when assertion FAILS — very helpful for debugging!
    await expect(button, '🔴 Home button should be visible on the page').toBeVisible();
    await expect(button, '🔴 Home button text should be exactly "Home"').toHaveText('Home');

    console.log('✅ Best practice assertions passed!');
});
