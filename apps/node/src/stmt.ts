/* Hi There
This file contains the stmt */

// Load env
import env from './getenv';

import Database from 'better-sqlite3';
const db = new Database('./db/mydb.db');


// Security risks for later: nulls
db.function('pubid',{'deterministic' : true}, 
    (privid:number) => 
    (((privid * env.multkey) % (1 << 24)) ^ env.xorkey)
    .toString(16).padStart(6,'0')
);

db.function('privid',{'deterministic' : true}, 
    (pubid:string) =>
    (((parseInt(pubid,16) ^ env.xorkey) * env.multinvkey) % (1 << 24) )
);

import { API } from '@cms/api';

export const db_close = () => {
    db.close()  
}

type Elem<T> = T extends (infer U)[] ? U : never;

const prepGet =
<T extends {path: any, res: any}>(sql: string) => 
    db.prepare<T['path'],Elem<T['res']>>(sql)

export const _test_inst = 
db.prepare(`select pubid(id) as id, name from inst`);

export const get_batch = 
prepGet<API.get.batch>
(`select pubid(id) as id, name from batch where inst_fk = privid(@inst_id)`)

export const get_std = 
prepGet<API.get.std>
(`select pubid(s.id) as id, s.name, s.prof from enroll as e
    join std as s on 
    e.std_fk = s.id
    where e.batch_fk = privid(@batchid)`);

export const get_exm = 
prepGet<API.get.exm>
(`select pubid(id) as id, name, date, total
    from exm where batch_fk = privid(@batchid)`)

export const get_att = 
prepGet<API.get.att>
(`select pubid(id) as id, date
    from att where batch_fk = privid(@batchid)`)

export const get_pay = 
prepGet<API.get.pay>
(`select pubid(id) as id, name, start_date, end_date, amount
    from pay where batch_fk = privid(@batchid)`)

export const get_exm2 = 
prepGet<API.get.exm2>
(`select pubid(e2.id) as id, e2.status, e2.obtain
    from exm as e
    join exm2 as e2
    on e2.exm_fk = e.id 
    where e.id = privid(@exmid)`)

export const get_att2 = 
prepGet<API.get.att2>
(`select pubid(e2.id) as id, e2.status
    from att as e
    join att2 as e2
    on e2.att_fk = e.id 
    where e.id = privid(@attid)`)

export const get_pay2 = 
prepGet<API.get.pay2>
(`select pubid(e2.id) as id, e2.status
    from pay as e
    join pay2 as e2
    on e2.pay_fk = e.id 
    where e.id = privid(@payid)`)