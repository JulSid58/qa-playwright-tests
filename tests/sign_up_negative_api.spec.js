import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';

const scenarios = [
  { name: 'Missing email', data: { password: 'ExamplePass123!', password_confirmation: 'ExamplePass123!' } },
  { name: 'Missing password', data: { email: 'qa.user@example.invalid' } },
  { name: 'Empty body', data: {} },
  { name: 'Malformed email', data: { email: 'not-an-email', password: 'ExamplePass123!', password_confirmation: 'ExamplePass123!' } },
  { name: 'Password confirmation mismatch', data: { email: 'qa.user@example.invalid', password: 'ExamplePass123!', password_confirmation: 'DifferentPass123!' } }
];

for (const scenario of scenarios) {
  test(`Sign up rejects ${scenario.name.toLowerCase()}`, async ({ request }) => {
    const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/sign-up`, {
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      data: scenario.data
    });
    expect(response.status()).toBe(422);
  });
}
