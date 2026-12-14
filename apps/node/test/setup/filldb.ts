import Database from 'better-sqlite3';

/* by any chance first time so lets run ddl */
import ddl from '../../src/database/schema.ts';
const db = new Database(dbname);
/* Refill with demo data 
dont use if db is already filed with good data !! */

import data from './filldata.json' with { type: 'json' };
import dbname from '../../src/database/dbname.ts';
// console.table(data);
console.log(dbname);
try {
    //DDL
    db.exec(ddl);

    const inst = db.prepare('insert into inst(pass,name) values(?,?)');
    const std = db.prepare('insert into std(phone,pass,name) values(?,?,?)');
    const batch = db.prepare('insert into batch(name,inst_fk) values(?,?)');
    const enroll = db.prepare(
        'insert into enroll(batch_fk,std_fk,prof) values(?,?,?)'
    );
    const exm = db.prepare(
        'insert into exm(name,date,total,batch_fk) values(?,?,?,?)'
    );
    const exm2 = db.prepare(
        'insert into exm2(status,obtain,exm_fk,enroll_fk) values(?,?,?,?)'
    );
    const att = db.prepare('insert into att(date,batch_fk) values(?,?)');
    const att2 = db.prepare(
        'insert into att2(status,att_fk,enroll_fk) values(?,?,?)'
    );
    const pay = db.prepare(
        'insert into pay(name,start_date,end_date,amount,batch_fk) values(?,?,?,?,?)'
    );
    const pay2 = db.prepare(
        'insert into pay2(status,pay_fk,enroll_fk) values(?,?,?)'
    );

    db.exec(`
        DELETE FROM inst;
        DELETE FROM batch;
        DELETE FROM enroll;
        DELETE FROM std;
        DELETE FROM exm;
        DElETE FROM exm2;
        DELETE FROM att;   
        DELETE FROM att2;
        DELETE FROM pay;
        DELETE FROM pay2;
    `);

    db.transaction(() => {
        console.log('Inserting');
        for (const x of data.inst) inst.run(x);
        for (const x of data.batch) batch.run(x);
        for (const x of data.std) std.run(x);
        for (const x of data.enroll) enroll.run(x);
        for (const x of data.exm) exm.run(x);
        for (const x of data.exm2) exm2.run(x);
        for (const x of data.att) att.run(x);
        for (const x of data.att2) att2.run(x);
        for (const x of data.pay) pay.run(x);
        for (const x of data.pay2) pay2.run(x);
    })();
} catch (err) {
    if (err instanceof Error) {
        console.log('Error at fillerdb.ts');
        console.error(err);
        db.close();
        process.exit(0);
    }
}

db.close();
console.log('Adios from fillerdb');
