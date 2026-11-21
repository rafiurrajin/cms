/* This file is explictly for DDL of sqlite db */

import { ddl } from "./ddl";
import Database from "better-sqlite3";
const db = new Database('./db/mydb.db');
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

try{
    db.exec(ddl)
} catch (err) {
    console.log("Found Error");
    console.error(err);
}

export default db;