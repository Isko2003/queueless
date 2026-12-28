import { expect, test } from '@playwright/test'
import type { PerformanceObserverInit } from 'node:perf_hooks'

const PAGES = [
  ['/explore', 'a[href^="/business/"]'],
  ['/business/cedar-and-comb-barbers', 'input[type="radio"]'],
]

for (const [path, ready] of PAGES) {
  test(`${path} does not jump while data loads`, async ({ page }) => {
    await page.route('**/rest/v1/**', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 800))
      await route.continue()
    })

    await page.goto(path)
    await expect(page.locator(ready).first()).toBeVisible()

    const shift = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let total = 0

          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              total += (entry as PerformanceEntry & { value: number }).value
            }
          }).observe({ type: 'layout-shift', buffered: true } as unknown as PerformanceObserverInit)

          setTimeout(() => resolve(total), 500)
        }),
    )

    expect(shift).toBeLessThan(0.1)
  })
}
