import { test, expect } from '@playwright/test';
import { uniqueEmail } from '../helpers/api.js';
import { loginViaUi, registerViaUi, logoutViaUi } from '../helpers/ui.js';

/**
 * Cobre RN-01 — Autenticação
 */
test.describe('RN-01 Autenticação', () => {
  test('RN-01.1 registra usuário novo e entra no Dashboard', async ({ page }) => {
    const email = uniqueEmail('auth');
    await registerViaUi(page, {
      name: 'Tester Auth',
      email,
      password: 'senha123',
    });

    await expect(page.getByTestId('dashboard-title')).toBeVisible();
    await expect(page.getByText('Tester Auth', { exact: true })).toBeVisible();
  });

  test('RN-01.4 login com senha errada mostra erro e permanece no login', async ({
    page,
  }) => {
    const email = uniqueEmail('badlogin');
    await registerViaUi(page, {
      name: 'Bad Login',
      email,
      password: 'senha123',
    });
    await logoutViaUi(page);

    await loginViaUi(page, { email, password: 'senha-errada' });
    await expect(page.getByTestId('login-error')).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test('RN-01.3 login válido redireciona ao Dashboard', async ({ page }) => {
    const email = uniqueEmail('goodlogin');
    await registerViaUi(page, {
      name: 'Good Login',
      email,
      password: 'senha123',
    });
    await logoutViaUi(page);

    await loginViaUi(page, { email, password: 'senha123', expectSuccess: true });
    await expect(page.getByTestId('dashboard-title')).toBeVisible();
  });
});
