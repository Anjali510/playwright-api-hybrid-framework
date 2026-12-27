import { test as base } from '@playwright/test';
import { UsersApi } from '../api/UsersApi';

type ApiFixtures = { usersApi: UsersApi };

export const test = base.extend<ApiFixtures>({
  usersApi: async ({ request }, use) => {
    await use(new UsersApi(request));
  }
});

export { expect } from '@playwright/test';