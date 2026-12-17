import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        name: 'nodeServer',
        environment: 'node',
        include: ['test/**/*.{test,spec}.ts'],
        setupFiles: ['test/setup/localSetup.ts'],
        globalSetup: ['test/setup/globalSetup.ts'],
        env: { dbname: './db/mydb.test.db' },
    },
});
