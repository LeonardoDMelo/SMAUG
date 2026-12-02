import { test, expect } from '@playwright/test';
import { apiRequest } from '../helpers/api.js';

/**
 * Cobre RN-01.5 e RN-01.6 — rotas protegidas
 */
test.describe('Rotas protegidas', () => {
  const privatePaths = ['/', '/consoles', '/games', '/achievements', '/quiz', '/users'];

  for (const path of privatePaths) {
    test(`frontend redireciona deslogado de ${path} para /login`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(/\/login/);
      await expect(page.getByTestId('login-form')).toBeVisible();
    });
  }

  test('API privada sem token retorna 401', async () => {
    const result = await apiRequest('/games');
    expect(result.status).toBe(401);
    expect(result.data.error).toBeTruthy();
  });
});
