import { expect, test } from '@playwright/test'

test('the skip link moves focus to the main content', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.locator('a[href="#main-content"]')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main-content')).toBeFocused()
})

test('search keeps keyboard focus after submitting', async ({ page }) => {
  await page.goto('/explore')

  const searchInput = page.getByRole('searchbox', {
    name: 'Business or service',
  })

  const resultsStatus = page.getByRole('status')

  await searchInput.fill('cedar')
  await searchInput.press('Enter')

  await expect(resultsStatus).toContainText(/businesses? found\./, {
    timeout: 15000,
  })

  await expect(searchInput).toBeFocused()
})
