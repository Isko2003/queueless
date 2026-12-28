import { expect, test } from '@playwright/test'

const PAGES = [
  ['/', 'a[href^="/business/"]'],
  ['/explore', 'a[href^="/business/"]'],
  ['/business/cedar-and-comb-barbers', 'input[type="radio"]'],
  ['/login', 'form'],
  ['/register', 'form'],
]

for (const [path, ready] of PAGES) {
  test(`${path} works under the security policy`, async ({ page }) => {
    await page.addInitScript(() => {
      const list: string[] = []
      Object.assign(window, { cspViolations: list })
      document.addEventListener('securitypolicyviolation', (event) => {
        list.push(`${event.violatedDirective} ${event.blockedURI}`)
      })
    })
    const response = await page.goto(path)
    // Without this the test would also pass when no policy is sent.
    expect(response?.headers()['content-security-policy']).toContain("default-src 'self'")
    await expect(page.locator(ready).first()).toBeVisible()
    const violations = await page.evaluate(
      () => (window as unknown as { cspViolations: string[] }).cspViolations,
    )
    expect(violations).toEqual([])
  })
}
