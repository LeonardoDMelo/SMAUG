import { test, expect } from '@playwright/test';
import { apiRequest, registerUser, uniqueEmail } from '../helpers/api.js';
import { loginViaUi } from '../helpers/ui.js';

/**
 * Cobre RN-02 — Coleção (via API autenticada + smoke na UI)
 */
test.describe('RN-02 Coleção', () => {
  test('cria console e jogo isolados ao usuário autenticado', async ({ page }) => {
    const user = await registerUser({
      name: 'Colecionador E2E',
      email: uniqueEmail('colecao'),
      password: 'senha123',
    });

    const consoleRes = await apiRequest('/consoles', {
      method: 'POST',
      token: user.token,
      body: {
        name: 'PlayStation 2',
        releaseDate: '2000-03-04',
        manufacturer: 'Sony',
        generation: 6,
        mediaType: 'DVD',
        images: [],
        pricePaid: 300,
        estimatedValue: 450,
        rating: 9,
        trivia: 'E2E console',
      },
    });
    expect(consoleRes.status).toBe(201);
    expect(consoleRes.data.name).toBe('PlayStation 2');

    const gameRes = await apiRequest('/games', {
      method: 'POST',
      token: user.token,
      body: {
        name: 'Shadow of the Colossus',
        releaseDate: '2005-10-18',
        developer: 'Team Ico',
        saga: 'Colossus',
        genres: ['Action', 'Adventure'],
        consoleName: 'PlayStation 2',
        synopsis: 'E2E game',
        isDigital: true,
        pricePaid: 100,
        estimatedValue: 200,
        rating: 10,
      },
    });
    expect(gameRes.status).toBe(201);
    expect(gameRes.data.isDigital).toBe(true);

    const other = await registerUser({
      name: 'Outro User',
      email: uniqueEmail('outro'),
      password: 'senha123',
    });
    const otherGames = await apiRequest('/games', { token: other.token });
    expect(otherGames.status).toBe(200);
    expect(otherGames.data.find((g) => g.id === gameRes.data.id)).toBeFalsy();

    await loginViaUi(page, {
      email: user.email,
      password: user.password,
      expectSuccess: true,
    });
    await page.goto('/games');
    await expect(page.getByRole('heading', { name: /Jogos|Games/i })).toBeVisible();
    await expect(page.getByText('Shadow of the Colossus')).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText(/Digital/)).toBeVisible();
  });
});
