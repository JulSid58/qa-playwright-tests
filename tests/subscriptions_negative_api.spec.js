import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';

test('Subscriptions API rejects requests without authorization', async ({ request }) => {
  const response = await request.get(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/subscriptions`, {
    headers: { Accept: 'application/json' }
  });
  expect(response.status()).toBe(401);
});

test('Subscriptions API rejects an invalid bearer token', async ({ request }) => {
  const response = await request.get(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/subscriptions`, {
    headers: { Authorization: 'Bearer deliberately-invalid-token', Accept: 'application/json' }
  });
  expect(response.status()).toBe(401);
});
