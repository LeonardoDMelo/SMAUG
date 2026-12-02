import { test, expect } from '@playwright/test';
import {
  apiRequest,
  loginUser,
  promoteSecondaryAdmin,
  registerUser,
  uniqueEmail,
} from '../helpers/api.js';
import { loginViaUi, logoutViaUi } from '../helpers/ui.js';

/**
 * Cobre RN-03.4, RN-04.4 e RN-05 — papéis e funções de teste
 */
test.describe('RN-05 Papéis e funções de teste', () => {
  test('usuário comum não vê reset do quiz nem painel admin de conquistas', async ({
    page,
  }) => {
    const user = await registerUser({
      name: 'Comum E2E',
      email: uniqueEmail('comum'),
      password: 'senha123',
    });

    await loginViaUi(page, {
      email: user.email,
      password: user.password,
      expectSuccess: true,
    });

    await page.goto('/quiz');
    await expect(page.getByRole('heading', { name: 'Quiz Diário' })).toBeVisible();
    await expect(page.getByTestId('quiz-reset-button')).toHaveCount(0);

    await page.goto('/achievements');
    await expect(page.getByRole('heading', { name: 'Conquistas' })).toBeVisible();
    await expect(page.getByTestId('achievements-admin-panel')).toHaveCount(0);
    await expect(page.getByTestId('nav-users')).toHaveCount(0);

    const resetApi = await apiRequest('/quiz/reset', {
      method: 'POST',
      token: user.token,
    });
    expect(resetApi.status).toBe(403);

    const grantApi = await apiRequest('/achievements/grant-all', {
      method: 'POST',
      token: user.token,
    });
    expect(grantApi.status).toBe(403);

    const usersApi = await apiRequest('/users', { token: user.token });
    expect(usersApi.status).toBe(403);
  });

  test('adm secundário vê funções de teste, mas não a tela de usuários', async ({
    page,
  }) => {
    const primaryEmail = process.env.E2E_ADMIN_EMAIL || 'leonardodavimelo@live.com';
    const primaryPassword = process.env.E2E_ADMIN_PASSWORD || '123456';

    let primary;
    try {
      primary = await loginUser(primaryEmail, primaryPassword);
    } catch {
      test.skip(true, 'Adm principal indisponível neste ambiente (defina E2E_ADMIN_EMAIL/PASSWORD)');
      return;
    }

    const secondary = await registerUser({
      name: 'Secundario E2E',
      email: uniqueEmail('sec'),
      password: 'senha123',
    });

    const promote = await promoteSecondaryAdmin(secondary.user.id, primary.token);
    expect(promote.status).toBe(200);

    const secondaryLogin = await loginUser(secondary.email, secondary.password);
    expect(secondaryLogin.user.role).toBe('SECONDARY_ADMIN');

    await loginViaUi(page, {
      email: secondary.email,
      password: secondary.password,
      expectSuccess: true,
    });

    await page.goto('/quiz');
    await expect(page.getByTestId('quiz-reset-button')).toBeVisible();

    await page.goto('/achievements');
    await expect(page.getByTestId('achievements-admin-panel')).toBeVisible();
    await expect(page.getByTestId('nav-users')).toHaveCount(0);

    await page.goto('/users');
    await expect(page).not.toHaveURL(/\/users/);

    const usersApi = await apiRequest('/users', { token: secondaryLogin.token });
    expect(usersApi.status).toBe(403);
  });

  test('adm principal vê menu Usuários e funções de teste', async ({ page }) => {
    const primaryEmail = process.env.E2E_ADMIN_EMAIL || 'leonardodavimelo@live.com';
    const primaryPassword = process.env.E2E_ADMIN_PASSWORD || '123456';

    try {
      await loginUser(primaryEmail, primaryPassword);
    } catch {
      test.skip(true, 'Adm principal indisponível neste ambiente');
      return;
    }

    await loginViaUi(page, {
      email: primaryEmail,
      password: primaryPassword,
      expectSuccess: true,
    });

    await expect(page.getByTestId('nav-users')).toBeVisible();
    await page.goto('/quiz');
    await expect(page.getByTestId('quiz-reset-button')).toBeVisible();
    await page.goto('/achievements');
    await expect(page.getByTestId('achievements-admin-panel')).toBeVisible();

    await page.getByTestId('nav-users').click();
    await expect(page).toHaveURL(/\/users/);
    await expect(page.getByRole('heading', { name: 'Usuários' })).toBeVisible();

    await logoutViaUi(page);
  });
});
