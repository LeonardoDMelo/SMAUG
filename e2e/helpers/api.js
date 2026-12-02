const API_URL = process.env.E2E_API_URL || 'http://localhost:3000/api';

export async function apiRequest(path, { method = 'GET', token, body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  return { status: response.status, data, ok: response.ok };
}

export function uniqueEmail(prefix = 'e2e') {
  return `${prefix}.${Date.now()}.${Math.floor(Math.random() * 1000)}@smaug.test`;
}

export async function registerUser({
  name = 'Usuario E2E',
  email = uniqueEmail(),
  password = 'senha123',
} = {}) {
  const result = await apiRequest('/auth/register', {
    method: 'POST',
    body: { name, email, password },
  });

  if (!result.ok) {
    throw new Error(`Falha ao registrar ${email}: ${JSON.stringify(result.data)}`);
  }

  return { ...result.data, password, email };
}

export async function loginUser(email, password) {
  const result = await apiRequest('/auth/login', {
    method: 'POST',
    body: { email, password },
  });

  if (!result.ok) {
    throw new Error(`Falha no login ${email}: ${JSON.stringify(result.data)}`);
  }

  return result.data;
}

export async function promoteSecondaryAdmin(targetUserId, primaryToken) {
  return apiRequest(`/users/${targetUserId}/role`, {
    method: 'PATCH',
    token: primaryToken,
    body: { isSecondaryAdmin: true },
  });
}
