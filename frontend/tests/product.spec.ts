import { test, expect } from '@playwright/test';

test.describe('商品管理', () => {
  test.beforeEach(async ({ page }) => {
    // 假设已经登录
    await page.goto('/admin/products');
  });

  test('应该能添加新商品', async ({ page }) => {
    await page.click('[data-testid="add-product"]');
    
    await page.fill('[data-testid="product-name"]', '测试商品');
    await page.fill('[data-testid="product-price"]', '99.99');
    
    // 修改 Select 的选择方式
    await page.click('[data-testid="product-category"]');
    await page.click('.ant-select-item-option[title="电子产品"]');
    
    await page.click('[data-testid="submit"]');
    
    // 验证商品添加成功
    await expect(page.locator('.ant-message')).toContainText('添加成功');
    await expect(page.locator('table')).toContainText('测试商品');
  });

  test('应该能搜索商品', async ({ page }) => {
    // 修改搜索方式，使用 Input.Search 的搜索按钮
    await page.fill('[data-testid="search-input"]', '测试商品');
    await page.click('.ant-input-search-button');
    
    await expect(page.locator('table tr')).toHaveCount(2); // 包含表头
    await expect(page.locator('table')).toContainText('测试商品');
  });
}); 