import { Router } from 'express';
import db from '../database/db';
export const std = Router();

std.get('/prof/:id', (req, res) => {
    const r = getProf.get({ id: req.params.id });
    res.status(200).json(r);
});

std.get('/enrolls/:id', (req, res) => {
    const r = getEnroll.all({ id: req.params.id });
    res.status(200).json(r);
});

std.get('/exm/:id', (req, res) => {
    const r = getExm.all({ id: req.params.id });
    res.status(200).json(r);
});

std.get('/att/:id', (req, res) => {
    const r = getAtt.all({ id: req.params.id });
    res.status(200).json(r);
});

std.get('/pay/:id', (req, res) => {
    const r = getPay.all({ id: req.params.id });
    res.status(200).json(r);
});

// SQL statements

const getProf = db.prepare(
    'select pubid(id) as id, name, phone from std where id = privid(:id)'
);

const getEnroll = db.prepare(
    `select pubid(i.id) as instid, i.name as instname, 
    pubid(b.id) as batchid, b.name as batchname
    from enroll as e 
    join batch as b
    on(e.batch_fk = b.id)
    join inst as i
    on (i.id = b.inst_fk)
    where e.std_fk = privid(:id)`
);

const getExm = db.prepare(
    `select e.name, e.total, e.date, e2.status, e2.obtain
    from exm2 as e2 join exm as e
    on (e2.exm_fk = e.id)
    where e2.enroll_fk = privid(:id)`
);

const getAtt = db.prepare(
    `select e.date, e2.status
    from att2 as e2 join att as e
    on (e2.att_fk = e.id)
    where e2.enroll_fk = privid(:id)`
);

const getPay = db.prepare(
    `select e.name, e.amount, e.start_date, e.end_date, e2.status
    from pay2 as e2 join pay as e
    on (e2.pay_fk = e.id)
    where e2.enroll_fk = privid(:id)`
);
