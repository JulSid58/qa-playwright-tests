import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';

const cases = [
  { name: 'Missing email', body: { password: 'ExamplePass123!' } },
  { name: 'Missing password', body: { email: 'qa.user@example.invalid' } },
  { name: 'Empty body', body: {} },
  { name: 'Malformed email', body: { email: 'not-an-email', password: 'ExamplePass123!' } }
];

for (const scenario of cases) {
  test(`Sign in rejects ${scenario.name.toLowerCase()}`, async ({ request }) => {
    const response = await request.post(`${ENVIRONMENTS[CURRENT_ENV]}/api/${API_VERSION}/sign-in`, {
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      data: scenario.body
    });
    expect(response.status()).toBe(422);
  });
}
