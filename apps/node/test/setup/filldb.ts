/* Avoid reading this file. Its a mess pilled file meant for messy peoplelike MR.R */

/* by any chance first time so lets run ddl */
import ddl from '../../src/database/schema.ts';
import db from '../../src/database/db.ts';

/* Refill with demo data 
dont use if db is already filed with good data !! */

import data from './filldata.json' with { type: 'json' };
console.log(process.env.DB_NAME);
try {
    //DDL
    db.exec(ddl);

    const i = db.prepare('insert into i(phash,name) values(?,?)');
    const s = db.prepare('insert into s(phone,phash,name) values(?,?,?)');
    const c = db.prepare('insert into c(name,i_fk) values(?,?)');
    const en = db.prepare('insert into en(c_fk,s_fk,prof) values(?,?,?)');
    const x = db.prepare('insert into x(name,date,total,c_fk) values(?,?,?,?)');
    const x2 = db.prepare(
        'insert into x2(status,obtain,x_fk,en_fk) values(?,?,?,?)'
    );
    const a = db.prepare('insert into a(date,c_fk) values(?,?)');
    const a2 = db.prepare('insert into a2(status,a_fk,en_fk) values(?,?,?)');
    const p = db.prepare(
        'insert into p(name,start_date,end_date,amount,c_fk) values(?,?,?,?,?)'
    );
    const p2 = db.prepare('insert into p2(status,p_fk,en_fk) values(?,?,?)');

    db.exec(`
        DELETE FROM i;
        DELETE FROM c;
        DELETE FROM en;
        DELETE FROM s;
        DELETE FROM x;
        DElETE FROM x2;
        DELETE FROM a;   
        DELETE FROM a2;
        DELETE FROM p;
        DELETE FROM p2;
    `);

    db.transaction(() => {
        console.log('Inserting');
        for (const x of data.i) i.run(x);
        for (const x of data.c) c.run(x);
        for (const x of data.s) s.run(x);
        for (const x of data.en) en.run(x);
        // Sad execption
        for (const y of data.x) x.run(y);
        for (const x of data.x2) x2.run(x);
        for (const x of data.a) a.run(x);
        for (const x of data.a2) a2.run(x);
        for (const x of data.p) p.run(x);
        for (const x of data.p2) p2.run(x);
    })();
} catch (err) {
    if (err instanceof Error) {
        console.log('Error at fillerdb.ts');
        console.error(err);
        db.close();
        process.exit(0);
    }
}

console.log('Adios from fillerdb');
