import { test, expect } from '../../src/fixtures/apiFixture';
import { readUserTestData } from '../../src/utils/excelReader';

const userRows = readUserTestData();

for (const row of userRows) {
  test(`${row.testCase} - GET user ${row.userId}`, async ({ usersApi }) => {
    const response = await usersApi.getUser(row.userId);

    expect(response.status()).toBe(row.expectedStatus);

    const responseBody = await response.json();
    expect(responseBody.id).toBe(row.userId);
    expect(responseBody.name).toBe(row.expectedName);
    expect(responseBody.email).toBeTruthy();
  });
}

test('GET all users - validate response structure', async ({ usersApi }) => {
  const response = await usersApi.getAllUsers();
  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(Array.isArray(body)).toBeTruthy();
  expect(body.length).toBeGreaterThan(0);
  expect(body[0]).toHaveProperty('id');
  expect(body[0]).toHaveProperty('name');
});