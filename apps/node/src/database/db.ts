import Database from 'better-sqlite3';
import env from '../helpers/getenv';
import ddl from './schema';
import dbname from './dbname';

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

db.function('pubid', (privid: number) =>
    (((privid * env.multkey) % (1 << 24)) ^ env.xorkey)
        .toString(16)
        .padStart(6, '0')
);

db.function(
    'privid',
    (pubid: string) =>
        ((parseInt(pubid, 16) ^ env.xorkey) * env.multinvkey) % (1 << 24)
);

export default db;
