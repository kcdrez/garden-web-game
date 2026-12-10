import { configDefaults, defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Agent worktrees live under .claude/worktrees; their copies of the tests aren't ours.
  test: { exclude: [...configDefaults.exclude, '.claude/**'] },
});
