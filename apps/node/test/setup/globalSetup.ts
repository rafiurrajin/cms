import Database from 'better-sqlite3';
import { buildTestDB } from './filldb.ts';
export default async function () {
    const db = new Database('./db/mydb.test.db');
    buildTestDB(db);
    return async () => db.close();
}
