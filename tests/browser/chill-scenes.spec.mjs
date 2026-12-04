import { test, expect } from '@playwright/test';

test('Chill Brain mission paintings load on the cards and playable session screen', async ({ page }) => {
  await page.addInitScript(() => {
    if (location.pathname.includes('/games/chill-brain-rewards/')) {
      localStorage.setItem('larriverse.chillBrain.v1', JSON.stringify({
        onboardingComplete: true,
        guide: { name: 'Tester', age: '', avatar: '🌱', profile: 'little' }
      }));
    }
  });
  await page.goto('/games/chill-brain-rewards/index.html');
  const cards = page.locator('.mission-card');
  await expect(cards).toHaveCount(4);
  await expect(page.locator('#sessionView')).toBeHidden();

  for (let i = 0; i < 4; i += 1) {
    const painting = cards.nth(i).locator('.mission-art');
    await painting.scrollIntoViewIfNeeded();
    await expect.poll(() => painting.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
    await cards.nth(i).getByRole('button', { name: 'Start mission' }).click();
    await expect(page.locator('#homeView')).toBeHidden();
    const sessionPainting = page.locator('#sessionArt');
    await expect(sessionPainting).toHaveAttribute('src', await painting.getAttribute('src'));
    await expect.poll(() => sessionPainting.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
    await expect(page.locator('#sessionName')).toHaveText(await cards.nth(i).locator('h3').textContent());
    const buttonTextWidth = await page.locator('#leaveSession').evaluate(button => {
      const style = getComputedStyle(button);
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      context.font = `${style.fontSize} ${style.fontFamily}`;
      return context.measureText(button.textContent).width;
    });
    expect(buttonTextWidth).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    await page.getByRole('button', { name: '← Leave gently' }).click();
    await expect(page.locator('#sessionView')).toBeHidden();
    await expect(cards).toHaveCount(4);
  }

  await page.evaluate(() => window.LarriVerseArcade.setSettings({ theme: 'dark', highContrast: true }));
  await expect(page.locator('html')).toHaveClass(/larriverse-high-contrast/);
  await expect(cards.first().getByRole('button', { name: 'Start mission' })).toBeVisible();
  await cards.first().getByRole('button', { name: 'Start mission' }).click();
  await expect(page.getByRole('button', { name: 'Start mission' }).last()).toBeVisible();
});
