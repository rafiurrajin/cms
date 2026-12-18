import { afterAll } from 'vitest';
import db from '../../src/database/db.ts';

afterAll(() => {
    db.close();
});
