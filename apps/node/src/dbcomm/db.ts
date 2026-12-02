import Database from "better-sqlite3";
import env from "../utils/getenv";

const db = new Database('./db/mydb.db');
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.function('pubid', (privid:number) => 
    (((privid * env.multkey) % (1 << 24)) ^ env.xorkey)
    .toString(16).padStart(6,'0'));

db.function('privid', (pubid:string) =>
    (((parseInt(pubid,16) ^ env.xorkey) * env.multinvkey) % (1 << 24) ))

export default db;