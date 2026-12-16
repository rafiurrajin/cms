import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        name: 'nodeServer',
        environment: 'node',
        include: ['test/**/*.{test,spec}.ts'],
        globalSetup: ['test/setup/setup.ts'],
        env: { DB_NAME: './db/mydb.test.db' },
    },
});
