import { defineConfig, devices } from '@playwright/test';
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

// End-to-end tests (owned by the tester). Run with `npm run e2e`.
// They start their own Vite dev server on E2E_PORT (default 5293), never KC's 5173 (dev) or 4173 (play).
const PORT = Number(process.env.E2E_PORT ?? 5293);

/**
 * The Chromium to drive: PW_CHROMIUM if set; otherwise the headless shell this @playwright/test expects;
 * otherwise the newest headless shell already in the Playwright cache (we never run `playwright install`).
 */
function chromiumPath(): string | undefined {
  if (process.env.PW_CHROMIUM) return process.env.PW_CHROMIUM;
  const cache = process.env.PLAYWRIGHT_BROWSERS_PATH ?? join(homedir(), 'Library', 'Caches', 'ms-playwright');
  if (!existsSync(cache)) return undefined;
  const shells = readdirSync(cache).filter((d) => d.startsWith('chromium_headless_shell-')).sort().reverse();
  for (const dir of shells) {
    for (const sub of readdirSync(join(cache, dir))) {
      const exe = join(cache, dir, sub, 'chrome-headless-shell');
      if (existsSync(exe)) return exe;
    }
  }
  return undefined;
}

export default defineConfig({
  testDir: 'e2e',
  // `.e2e.ts`, not `.spec.ts`, so vitest (`npm test`) doesn't pick these up.
  testMatch: '**/*.e2e.ts',
  outputDir: 'e2e/.results',
  timeout: 60_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  workers: 2,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'off',
    launchOptions: { executablePath: chromiumPath() },
  },
  projects: [
    { name: 'phone', use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 }, hasTouch: false } },
  ],
  webServer: {
    command: `npx vite --port ${PORT} --strictPort --bypass-lock`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
