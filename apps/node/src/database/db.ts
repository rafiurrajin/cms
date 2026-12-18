import Database from 'better-sqlite3';
import ddl from './schema.ts';
import { loadEnvFile } from 'process';
loadEnvFile();
if (process.env.dbname === undefined) throw new Error('No dbname');
const dbname = process.env.dbname;
const db = new Database(dbname);
try {
    db.exec(ddl);
} catch (err) {
    console.error('Problem in ddl');
    console.error(err);
    process.exit(1);
}
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

export default db;
