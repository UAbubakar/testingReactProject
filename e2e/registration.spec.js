import { test, expect } from '@playwright/test';

test('a user can register a student in the running website', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Student Registration' })).toBeVisible();
  await page.getByLabel('Student name').fill('Amina');
  await page.getByRole('button', { name: 'Register' }).click();

  await expect(page.getByRole('status')).toHaveText('Amina was registered successfully!');
  await expect(page.getByRole('list').getByText('Amina')).toBeVisible();
});
