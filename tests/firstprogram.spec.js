const {test,expect} = require('@playwright/test')
test('Testing my first GitHub program',async({page}) => {
    await page.goto('https://duckduckgo.com/');
    await page.locator('#searchbox_input').click();
    await page.locator('#searchbox_input').fill('Playwright by tester talk');
    await page.locator('#searchbox_input').press('Enter');
    await page.waitForTimeout(5000);
})