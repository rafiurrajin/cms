/* Hi There
This file contains the stmt */

import Database from 'better-sqlite3';
const db = new Database('./db/mydb.db');

import { API } from '@cms/api';

export const db_close = () => {
    db.close()  
}

type Elem<T> = T extends (infer U)[] ? U : never;

const prepGet =
<T extends {path: any, res: any}>(sql: string) => 
    db.prepare<T['path'],Elem<T['res']>>(sql)

export const get_batch = 
prepGet<API.get.batch>
(`select id, name from batch where inst_fk = @inst_id`)

export const get_std = 
prepGet<API.get.std>
(`select id, name, prof from std`);