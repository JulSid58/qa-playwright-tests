import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';

test('Sign in API returns an access token', async ({ request }) => {
  test.skip(!process.env.TEST_EMAIL || !process.env.TEST_PASSWORD, 'Set test credentials in .env');
  const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/sign-in`, {
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    data: { email: process.env.TEST_EMAIL, password: process.env.TEST_PASSWORD }
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('access_token');
  expect(body.token_type).toBe('Bearer');
  expect(typeof body.user_id).toBe('number');
});
