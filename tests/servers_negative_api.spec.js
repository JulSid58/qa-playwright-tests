import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';
import { login } from '../helpers/login.js';

test('Servers API rejects a request without token', async ({ request }) => {
  const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/servers`, {
    headers: { Accept: 'application/json' },
    data: { currentVersion: '1' }
  });

  expect(response.status()).toBe(401);
});

test('Servers API rejects an invalid token', async ({ request }) => {
  const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/servers`, {
    headers: {
      Authorization: 'Bearer deliberately-invalid-token',
      Accept: 'application/json'
    },
    data: { currentVersion: '1' }
  });

  expect(response.status()).toBe(401);
});

test('Servers API validates required currentVersion', async ({ request }) => {
  const token = await login(request);
  const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/servers`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' }
  });

  expect(response.status()).toBe(422);
});
