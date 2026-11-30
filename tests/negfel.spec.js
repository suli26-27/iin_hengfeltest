import test, { expect } from "@playwright/test"

const url = 'https://szit.hu/m/tehengfel/'

test('A böngésző címsora tartalmazza: Henger', async ({ page }) => {
    await page.goto(url)
    await expect(page).toHaveTitle(/Henger/)
})

test('A h1 elem tartalma', async ({ page }) => {
    await page.goto(url)
    const h1Element = page.locator('h1')
    await expect(h1Element).toContainText('Henger felszíne')
})

test('Számítás in: 30, 35, out: 12252.21', async ({ page }) => {
    await page.goto(url)

    await page.locator('#radius').fill('30')
    await page.locator('#height').fill('35')
    await page.locator('text=Számít').click()
    const resultInput = page.locator("#surface")

    await expect(resultInput).toHaveValue('12252.21')
})

