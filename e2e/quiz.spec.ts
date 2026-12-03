import { expect, test } from '@playwright/test';

async function answerUntilResult(page: import('@playwright/test').Page) {
  for (let index = 0; index < 36; index += 1) {
    if (await page.getByTestId('result-city').count()) return;
    const checkboxes = page.getByRole('checkbox');
    if (await checkboxes.count()) {
      await checkboxes.nth(0).click();
      if (await checkboxes.count() > 1) await checkboxes.nth(1).click();
      await page.getByRole('button', { name: /确认所选/ }).click();
      await page.waitForTimeout(180);
    } else {
      await page.waitForTimeout(300);
    }
  }
  if (!(await page.getByTestId('result-city').count())) {
    await page.getByRole('button', { name: '先看当前结果' }).click();
  }
}

test('县级单位模式可以完成问答、展示资料与搜索入口', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop');
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  await page.goto('/soulmatecity/');
  await page.getByRole('radio', { name: '中国' }).click();
  await page.getByRole('radio', { name: '县级单位' }).click();
  await expect(page.getByRole('radio', { name: /县级单位/ })).toContainText('2,974');
  await page.getByRole('button', { name: '开始找城市' }).click();
  await expect(page.getByText(/第 1 个线索/)).toBeVisible();

  await answerUntilResult(page);
  const result = page.getByTestId('result-city');
  await expect(result).toBeVisible();
  const city = (await result.innerText()).split('\n')[0];
  await expect(page.getByRole('link', { name: `在浏览器搜索 ${city}` })).toHaveAttribute(
    'href',
    /bing\.com\/search/,
  );
  await expect(page.getByText('城市小传')).toBeVisible();
  expect(errors).toEqual([]);
});

test('移动端无横向溢出且能够开始作答', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile');
  await page.goto('/soulmatecity/');
  const widths = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    document.documentElement.clientWidth,
  ]);
  expect(widths[0]).toBe(widths[1]);

  await page.getByRole('button', { name: '开始找城市' }).click();
  await expect(page.getByText(/第 1 个线索/)).toBeVisible();
  const quizWidths = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    document.documentElement.clientWidth,
  ]);
  expect(quizWidths[0]).toBe(quizWidths[1]);
});
