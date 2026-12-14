import { beforeAll, afterAll } from 'vitest';
import db from '../../src/database/db.ts';

beforeAll(async () => {
    await import('./filldb.ts');
});

afterAll(() => {
    db.close();
});
