import { test, expect } from '@playwright/test';
import { ENVIRONMENTS, CURRENT_ENV, API_VERSION } from '../Api_tests/env.js';

const baseURL = ENVIRONMENTS[CURRENT_ENV];

const injectionCases = [

  {
    name: "SQL injection in email",
    body: {
      email: "' OR 1=1 --",
      password: "DemoOnly!8d969eef6e"
    }
  },

  {
    name: "SQL injection in password",
    body: {
      email: "qa-fixture-5e7ba9ea@example.com",
      password: "' OR 1=1 --"
    }
  },

  {
    name: "XSS in email",
    body: {
      email: "<script>alert(1)</script>",
      password: "DemoOnly!8d969eef6e"
    }
  },

  {
    name: "XSS in password",
    body: {
      email: "qa-fixture-5e7ba9ea@example.com",
      password: "DemoOnly!5c140d35dc"
    }
  },

  {
    name: "SQL DROP attempt",
    body: {
      email: "'; DROP TABLE users; --",
      password: "DemoOnly!8d969eef6e"
    }
  },

  {
    name: "Command injection",
    body: {
      email: "test@test.com; rm -rf /",
      password: "DemoOnly!8d969eef6e"
    }
  },

  {
    name: "Path traversal payload",
    body: {
      email: "../../../../etc/passwd",
      password: "DemoOnly!8d969eef6e"
    }
  }

];

for (const caseData of injectionCases) {

  test(caseData.name, async ({ request }) => {

    const response = await request.post(`${baseURL}/api/${API_VERSION}/sign-in`, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      data: caseData.body
    });

    const status = response.status();

    console.log("TEST:", caseData.name);
    console.log("STATUS:", status);

    // API не должен падать
    expect(status).not.toBe(500);

  });

}