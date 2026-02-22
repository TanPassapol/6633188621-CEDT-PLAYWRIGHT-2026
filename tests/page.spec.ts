import { test, expect } from '@playwright/test';

test('Page Related Commands', async({ page }) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/');
    
    const title = await page.title();
    await expect(title).toBe('CURA Healthcare Service');
    const url = page.url();
    await expect(url).toBe('https://katalon-demo-cura.herokuapp.com/');

    await page.reload();
    await page.goBack();
    await page.goForward();
})