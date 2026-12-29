import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../api/env.js';

export async function login(request) {
  const baseURL = ENVIRONMENTS[CURRENT_ENV];
  const email = process.env.TEST_EMAIL;
  const password = process.env.TEST_PASSWORD;

  if (!email || !password) {
    throw new Error('Set TEST_EMAIL and TEST_PASSWORD in your local .env file.');
  }

  const response = await request.post(`${baseURL}/api/${API_VERSION}/sign-in`, {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    data: { email, password }
  });

  if (!response.ok()) {
    throw new Error(`Login failed with status ${response.status()}`);
  }

  const body = await response.json();
  if (!body.access_token) {
    throw new Error('Login response does not contain access_token.');
  }

  return body.access_token;
}
