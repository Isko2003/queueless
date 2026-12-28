import { expect, test } from '@playwright/test'

test('a visitor finds a business and must log in to book', async ({ page }) => {
  await page.goto('/explore')
  await page.getByLabel('Business or service').fill('cedar')
  await page.getByLabel('Business or service').press('Enter')
  await expect(page).toHaveURL(/query=cedar/)
  await page.locator('a[href="/business/cedar-and-comb-barbers"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cedar & Comb Barbers')
  await page.getByRole('radio', { name: /^Haircut/ }).check()
  await page.getByRole('link', { name: 'Book appointment' }).click()
  await expect(page).toHaveURL(/\/login/)
})

test('an unknown business shows a not-found state', async ({ page }) => {
  await page.goto('/business/does-not-exist')
  await expect(page.getByRole('heading', { name: 'Business not found' })).toBeVisible()
})

test('the dashboard requires a session', async ({ page }) => {
  await page.goto('/dashboard')
  await expect(page).toHaveURL(/\/login/)
})
