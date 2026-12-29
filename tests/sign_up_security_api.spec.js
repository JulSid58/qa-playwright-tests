import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';

const payloads = [
  { email: "' OR 1=1 --", password: 'x' },
  { email: '<script>alert(1)</script>', password: 'x' },
  { email: '../../etc/passwd', password: 'x' },
  { email: 'qa;echo-test@example.invalid', password: 'x' }
];

for (const [index, payload] of payloads.entries()) {
  test(`Sign up validation handles malformed payload ${index + 1}`, async ({ request }) => {
    const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/sign-up`, {
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      data: { ...payload, password_confirmation: payload.password }
    });
    expect(response.status()).not.toBe(500);
  });
}
