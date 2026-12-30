import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { test as setup } from '@components/TestFixture';

export const AUTH_STATE_PATH = '.auth/user.json';

setup('authenticate once and save storageState', async ({ page, ui, ctx }) => {
  mkdirSync(dirname(AUTH_STATE_PATH), { recursive: true });

  await ui.demoApp.loginSuccessfully({
    email: ctx.config.testUserEmail,
    password: ctx.config.testUserPassword,
  });

  await page.context().storageState({ path: AUTH_STATE_PATH });
});
