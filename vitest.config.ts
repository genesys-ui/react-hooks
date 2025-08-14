import react from '@vitejs/plugin-react';
import { coverageConfigDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'happy-dom',
    include: ['{src,stories}/**/*.test.ts?(x)'],
    coverage: {
      provider: 'v8',
      include: ['{src,stories}/**/*'],
      exclude: [
        ...coverageConfigDefaults.exclude,
        'storybook-static/**/*',
        '**/*.stories.tsx',
      ],
    },
  },
});
