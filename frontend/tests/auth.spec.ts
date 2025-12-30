import { test, expect } from '@playwright/test';

test.describe('认证流程', () => {
  test('应该能成功登录', async ({ page }) => {
    // 1. 导航到登录页面
    await page.goto('/login');
    await page.waitForLoadState('networkidle');
    
    // 2. 确认页面标题
    await expect(page.locator('h1')).toHaveText('登录');
    
    // 3. 填写表单
    await page.fill('input[placeholder="用户名"]', 'admin');
    await page.fill('input[placeholder="密码"]', 'admin123');
    
    // 4. 点击登录按钮
    await page.click('button[type="submit"]');
    
    // 5. 验证登录成功
    await expect(page).toHaveURL('/admin');
    // 可以添加更多验证，比如检查欢迎信息
    await expect(page.locator('.user-name')).toBeVisible();
  });

  // 添加更多认证相关测试
  test('登录失败时应显示错误信息', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[placeholder="用户名"]', 'wrong');
    await page.fill('input[placeholder="密码"]', 'wrong');
    await page.click('button[type="submit"]');
    
    // 验证错误提示
    await expect(page.locator('.ant-message-error')).toBeVisible();
  });
}); 