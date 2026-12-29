import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';
import { login } from '../helpers/login.js';

test('Subscriptions API returns the current user subscriptions', async ({ request }) => {
  const token = await login(request);
  const response = await request.get(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/subscriptions`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(Array.isArray(body)).toBeTruthy();
  if (body.length) {
    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('user_id');
    expect(body[0]).toHaveProperty('tariff_id');
  }
});
