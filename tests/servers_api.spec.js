import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';
import { login } from '../helpers/login.js';

test('Servers API returns a server list', async ({ request }) => {
  const token = await login(request);
  const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/servers`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    data: { currentVersion: process.env.APP_VERSION || '1' }
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('result');
  expect(body.result).toHaveProperty('list');
});
