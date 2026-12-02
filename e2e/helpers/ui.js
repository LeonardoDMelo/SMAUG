export async function registerViaUi(page, { name, email, password }) {
  await page.goto('/register');
  await page.getByTestId('register-name').fill(name);
  await page.getByTestId('register-email').fill(email);
  await page.getByTestId('register-password').fill(password);
  await page.getByTestId('register-submit').click();
  await page.waitForURL('**/');
}

export async function loginViaUi(page, { email, password, expectSuccess = false }) {
  await page.goto('/login');
  await page.getByTestId('login-email').fill(email);
  await page.getByTestId('login-password').fill(password);
  await page.getByTestId('login-submit').click();
  if (expectSuccess) {
    await page.waitForURL((url) => !url.pathname.includes('/login'));
  }
}

export async function logoutViaUi(page) {
  await page.getByTestId('logout-button').click();
  await page.waitForURL('**/login');
}
