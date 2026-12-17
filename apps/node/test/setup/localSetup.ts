import { afterAll } from 'vitest';
import db from '../../src/database/db';

afterAll(() => {
    db.close();
});
