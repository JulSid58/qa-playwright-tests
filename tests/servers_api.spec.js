import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../Api_tests/env.js';

test(`Servers API v${API_VERSION}`, async ({ request }) => {

  const baseURL = ENVIRONMENTS[CURRENT_ENV];

  // --- SIGN IN ---
  const loginResponse = await request.post(`${baseURL}/api/${API_VERSION}/sign-in`, {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    data: {
      email: "qa-fixture-5e7ba9ea@example.com",
      password: "DemoOnly!8d969eef6e"
    }
  });

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();
  const token = loginBody.access_token;

  console.log("TOKEN:", token);

  // --- SERVERS ---
  const serversResponse = await request.post(`${baseURL}/api/${API_VERSION}/servers`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json'
    },
    data: {
      currentVersion: "123"
    }
  });

  const serversBody = await serversResponse.json();

  console.log("SERVERS:", serversBody);

  expect(serversResponse.status()).toBe(200);

  // проверяем структуру ответа
  expect(serversBody).toHaveProperty('result');
  expect(serversBody.result).toHaveProperty('list');

});