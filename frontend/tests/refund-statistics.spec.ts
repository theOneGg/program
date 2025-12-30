import { test, expect } from '@playwright/test';

test.describe('退款统计页面', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/admin/payment/refund-statistics');
  });

  test('应该正确加载页面', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('退款统计');
    await expect(page.locator('.ant-card')).toHaveCount(3);
  });

  test('应该能筛选数据', async ({ page }) => {
    await page.click('[data-testid="date-picker"]');
    await page.locator('.ant-picker-cell').first().click();
    await page.locator('.ant-picker-cell').last().click();
    
    await page.click('[data-testid="filter-submit"]');
    await expect(page.locator('.ant-spin')).toBeVisible();
    await expect(page.locator('.ant-spin')).toBeHidden();
  });

  test('应该能导出数据', async ({ page }) => {
    await page.click('[data-testid="export-button"]');
    await expect(page.locator('.ant-message')).toContainText('导出成功', { timeout: 10000 });
  });
});