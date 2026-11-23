import Database from "better-sqlite3";

export const ddl = `
CREATE TABLE IF NOT EXISTS inst(
    id integer PRIMARY KEY ,
    pass text NOT NULL,
    name text NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS std(
    id integer PRIMARY KEY ,
    pass text NOT NULL,
    name text NOT NULL,
    prof text NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS batch(
    id integer PRIMARY KEY ,
    name text NOT NULL,
    inst_fk integer NOT NULL references inst(id) 
        ON DELETE CASCADE
) STRICT; 

CREATE INDEX IF NOT EXISTS idx_batch_inst_fk ON batch(inst_fk);

CREATE TABLE IF NOT EXISTS enroll(
    id integer PRIMARY KEY ,
    batch_fk integer NOT NULL references batch(id)
        ON DELETE CASCADE,
    std_fk integer NOT NULL references std(id)
        ON DELETE CASCADE,
    UNIQUE(batch_fk, std_fk)
) STRICT;

CREATE INDEX IF NOT EXISTS idx_enroll_std_fk ON enroll(std_fk);

CREATE TABLE IF NOT EXISTS exm(
    id integer PRIMARY KEY ,
    name text NOT NULL,
    date text NOT NULL,
    total integer NOT NULL,
    batch_fk integer NOT NULL references batch(id)
        ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_exm_batch_fk on exm(batch_fk);

CREATE TABLE IF NOT EXISTS exm2(
    id integer PRIMARY KEY ,
    status text NOT NULL,
    obtain integer NOT NULL,
    exm_fk integer NOT NULL references exm(id)
        ON DELETE CASCADE,
    enroll_fk integer NOT NULL references enroll(id)
        ON DELETE CASCADE,
    UNIQUE(exm_fk, enroll_fk),
    CHECK (status IN ('present' , 'absent'))
) STRICT;

CREATE INDEX IF NOT EXISTS idx_exm2_enroll_fk on exm2(enroll_fk);

CREATE TABLE IF NOT EXISTS att(
    id integer PRIMARY KEY ,
    date text NOT NULL,
    batch_fk integer NOT NULL references batch(id)
        ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_att_batch_fk on att(batch_fk);

CREATE TABLE IF NOT EXISTS att2(
    id integer PRIMARY KEY ,
    status text NOT NULL,
    att_fk integer NOT NULL references att(id)
        ON DELETE CASCADE,
    enroll_fk integer NOT NULL references enroll(id)
        ON DELETE CASCADE,
    UNIQUE(att_fk, enroll_fk),
    CHECK (status IN ('present','absent'))
) STRICT;

CREATE INDEX IF NOT EXISTS idx_att2_enroll_fk on att2(enroll_fk);

CREATE TABLE IF NOT EXISTS pay(
    id integer PRIMARY KEY ,
    name text NOT NULL,
    start_date text NOT NULL,
    end_date text NOT NULL,
    amount integer NOT NULL,
    batch_fk integer NOT NULL references batch(id)
        ON DELETE CASCADE
) STRICT;

CREATE INDEX IF NOT EXISTS idx_pay_batch_fk on pay(batch_fk);

CREATE TABLE IF NOT EXISTS pay2(
    id integer PRIMARY KEY ,
    status text NOT NULL,
    pay_fk integer NOT NULL references pay(id)
        ON DELETE CASCADE,
    enroll_fk integer NOT NULL references enroll(id)
        ON DELETE CASCADE,
    UNIQUE(pay_fk, enroll_fk),
    CHECK (status IN ('paid' , 'unpaid'))
) STRICT;

CREATE INDEX IF NOT EXISTS idx_pay2_enroll_fk on pay2(enroll_fk);
`

const db = new Database('./db/mydb.db');

try{
    db.exec(ddl)
} catch (err) {
    console.log("Found Error");
    console.error(err);
} finally{
    db.close();
}

