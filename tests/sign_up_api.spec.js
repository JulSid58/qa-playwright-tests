import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';

test('Sign up API accepts a new dedicated test account', async ({ request }) => {
  test.skip(!process.env.TEST_SIGNUP_EMAIL || !process.env.TEST_SIGNUP_PASSWORD,
    'Set TEST_SIGNUP_EMAIL and TEST_SIGNUP_PASSWORD for a dedicated test account.');
  const password = process.env.TEST_SIGNUP_PASSWORD;
  const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/sign-up`, {
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    data: {
      email: process.env.TEST_SIGNUP_EMAIL,
      password,
      password_confirmation: password,
      anonim: false,
      locale: process.env.TEST_LOCALE || 'en'
    }
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body).toHaveProperty('access_token');
  expect(body.token_type).toBe('Bearer');
  expect(typeof body.user_id).toBe('number');
});
