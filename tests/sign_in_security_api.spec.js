import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';

const payloads = [
  { name: 'SQL-like input', email: "' OR 1=1 --", password: 'invalid' },
  { name: 'XSS-like input', email: '<script>alert(1)</script>', password: 'invalid' },
  { name: 'Command-like input', email: 'qa;echo-test@example.invalid', password: 'invalid' },
  { name: 'Path-like input', email: '../../etc/passwd', password: 'invalid' }
];

for (const item of payloads) {
  test(`Sign in handles ${item.name} safely`, async ({ request }) => {
    const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/sign-in`, {
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      data: { email: item.email, password: item.password }
    });
    expect(response.status()).not.toBe(500);
  });
}
