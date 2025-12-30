import { test, expect } from '@playwright/test';

test.describe('订单管理', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/admin/orders');
  });

  test('应该能查看订单详情', async ({ page }) => {
    await page.click('text=查看详情 >> nth=0');
    
    await expect(page.locator('.order-detail')).toBeVisible();
    await expect(page.locator('.order-id')).toBeVisible();
    await expect(page.locator('.order-status')).toBeVisible();
  });

  test('应该能处理退款申请', async ({ page }) => {
    await page.goto('/admin/refunds');
    await page.click('[data-testid="approve-refund"]');
    
    await page.fill('[data-testid="refund-reason"]', '商品质量问题');
    await page.click('[data-testid="confirm-refund"]');
    
    await expect(page.locator('.ant-message')).toContainText('退款已处理');
  });
}); 