import { test, expect } from '../../src/fixtures/apiFixture';

test('POST user - validate created response', async ({ usersApi }) => {
  const payload = {
    name: 'Ananya QA',
    username: 'ananya_qa',
    email: 'ananya.qa@example.com'
  };

  const response = await usersApi.createUser(payload);
  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.name).toBe(payload.name);
  expect(body.username).toBe(payload.username);
  expect(body.email).toBe(payload.email);
  expect(body.id).toBeTruthy();
  console.log('Created user ID:', body.name);
});