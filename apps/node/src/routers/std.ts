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
    'select name, phone from s where id = :id'
);

const getEnroll = db.prepare<
    { id: number },
    { instid: number; instname: string; batchid: number; batchname: string }
>(
    `select i.id as instid, i.name as instname, 
    c.id as batchid, c.name as batchname
    from en join c
    on(en.c_fk = c.id)
    join i on (i.id = c.i_fk)
    where en.s_fk = :id`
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
    `select x.name, x.total, x.date, x2.status, x2.obtain
    from x2 join x
    on (x2.x_fk = x.id)
    where x2.en_fk = :id`
);

const getAtt = db.prepare<
    { id: number },
    { date: string; status: 'absent' | 'present' }
>(
    `select a.date, a2.status
    from a2 join a
    on (a2.a_fk = a.id)
    where a2.en_fk = :id`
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
    `select p.name, p.amount, p.start_date, p.end_date, p2.status
    from p2 join p
    on (p2.p_fk = p.id)
    where p2.en_fk = :id`
);
