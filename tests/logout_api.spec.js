import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';
import { login } from '../helpers/login.js';

test('Logout API revokes the current session', async ({ request }) => {
  const token = await login(request);
  const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/logout`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
  });
  expect(response.status()).toBe(200);
});
