import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(
    violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`),
  ).toEqual([])
}

const PAGES = [
  ['/', 'a[href^="/business/"]'],
  ['/explore', 'a[href^="/business/"]'],
  ['/business/cedar-and-comb-barbers', 'input[type="radio"]'],
  ['/business/does-not-exist', 'h1'],
  ['/login', 'form'],
  ['/register', 'form'],
  ['/forgot-password', 'form'],
]

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
})

for (const [path, ready] of PAGES) {
  test(`${path} has no detectable violations`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator(ready).first()).toBeVisible()
    await expectNoViolations(page)
  })
}

const email = process.env.E2E_EMAIL
const password = process.env.E2E_PASSWORD

test.describe('signed in', () => {
  test.skip(!email || !password, 'Set E2E_EMAIL and E2E_PASSWORD to run')

  for (const path of ['/dashboard', '/profile', '/notifications']) {
    test(`${path} has no detectable violations`, async ({ page }) => {
      await page.goto('/login')
      await page.locator('input[type="email"]').fill(email ?? '')
      await page.locator('input[type="password"]').fill(password ?? '')
      await page.locator('main button[type="submit"]').click()
      await expect(page).not.toHaveURL(/\/login/)
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expectNoViolations(page)
    })
  }
})
