import { Router } from 'express';
import db from '../database/db';
import { privid, pubid } from '../helpers/id_convert';
export const std = Router();

std.get('/prof/:id', (req, res) => {
    const r = getProf.get({ id: privid(req.params.id) });
    res.status(200).json(r);
});

std.get('/enrolls/:id', (req, res) => {
    const r = getEnroll.all({ id: privid(req.params.id) });
    const ret = r.map((x) => ({
        ...x,
        instid: pubid(x.instid),
        batchid: pubid(x.batchid),
    }));
    res.status(200).json(ret);
});

std.get('/exm/:id', (req, res) => {
    const r = getExm.all({ id: privid(req.params.id) });
    res.status(200).json(r);
});

std.get('/att/:id', (req, res) => {
    const r = getAtt.all({ id: privid(req.params.id) });
    res.status(200).json(r);
});

std.get('/pay/:id', (req, res) => {
    const r = getPay.all({ id: privid(req.params.id) });
    res.status(200).json(r);
});

// SQL statements

const getProf = db.prepare<{ id: number }, { name: string; phone: string }>(
    'select name, phone from std where id = :id'
);

const getEnroll = db.prepare<
    { id: number },
    { instid: number; instname: string; batchid: number; batchname: string }
>(
    `select i.id as instid, i.name as instname, 
    b.id as batchid, b.name as batchname
    from enroll as e 
    join batch as b
    on(e.batch_fk = b.id)
    join inst as i
    on (i.id = b.inst_fk)
    where e.std_fk = :id`
);

const getExm = db.prepare<
    { id: number },
    {
        name: string;
        total: number;
        date: string;
        status: 'absent' | 'present';
        obtain: number;
    }
>(
    `select e.name, e.total, e.date, e2.status, e2.obtain
    from exm2 as e2 join exm as e
    on (e2.exm_fk = e.id)
    where e2.enroll_fk = :id`
);

const getAtt = db.prepare<
    { id: number },
    { date: string; status: 'absent' | 'present' }
>(
    `select e.date, e2.status
    from att2 as e2 join att as e
    on (e2.att_fk = e.id)
    where e2.enroll_fk = :id`
);

const getPay = db.prepare<
    { id: number },
    {
        name: string;
        amount: number;
        start_date: string;
        end_date: string;
        status: 'paid' | 'unpaid';
    }
>(
    `select e.name, e.amount, e.start_date, e.end_date, e2.status
    from pay2 as e2 join pay as e
    on (e2.pay_fk = e.id)
    where e2.enroll_fk = :id`
);
