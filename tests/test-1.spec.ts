import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');
  await page.getByLabel('Facility').selectOption('Seoul CURA Healthcare Center');
  await page.getByLabel('Facility').selectOption('Tokyo CURA Healthcare Center');
  await page.getByRole('checkbox', { name: 'Apply for hospital readmission' }).check();
  await page.getByRole('checkbox', { name: 'Apply for hospital readmission' }).uncheck();
  await page.getByRole('radio', { name: 'Medicare' }).check();
  await page.getByRole('radio', { name: 'Medicaid' }).check();
  await page.getByRole('radio', { name: 'None' }).check();
  await page.getByRole('radio', { name: 'Medicare' }).check();await page.getByLabel('Facility').selectOption('Seoul CURA Healthcare Center');
  await page.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
  await page.getByRole('cell', { name: '22' }).click();
  await page.getByRole('textbox', { name: 'Comment' }).click();
  await page.getByRole('button', { name: 'Book Appointment' }).click();
  await page.getByRole('heading', { name: 'Appointment Confirmation' }).click();
  await page.getByRole('link', { name: 'Go to Homepage' }).click();
});