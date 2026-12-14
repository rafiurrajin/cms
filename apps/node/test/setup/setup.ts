import { vi, beforeAll, afterAll } from 'vitest';
import db from '../../src/database/db.ts';

vi.mock('../../src/database/dbname.ts', () => ({
    default: './db/mydb.test.db',
}));

beforeAll(async () => {
    await import('./filldb.ts');
});

afterAll(() => {
    db.close();
});
