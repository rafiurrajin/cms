import { Router } from 'express';
import db from '../database/db';
import { privid, pubid } from '../helpers/id_convert';
export const std = Router();

std.get('/prof/:s_id', (req, res) => {
    const r = getProf.get({ s_id: privid(req.params.s_id) });
    res.status(200).json(r);
});

std.get('/enrolls/:s_id', (req, res) => {
    const r = getEnroll.all({ s_id: privid(req.params.s_id) });
    const ret: {
        i_id: string;
        i_name: string;
        c_list: { c_id: string; c_name: string }[];
    }[] = [];
    for (const x of r) {
        const i_pub_id = pubid(x.i_id);
        const last = ret[ret.length - 1];
        if (!last || last.i_id !== i_pub_id)
            ret.push({ i_id: i_pub_id, i_name: x.i_name, c_list: [] });
        ret[ret.length - 1].c_list.push({
            c_id: pubid(x.c_id),
            c_name: x.c_name,
        });
    }
    res.status(200).json(ret.map(({ i_id, ...rest }) => ({ ...rest })));
});

std.get('/exm/:en_id', (req, res) => {
    const r = getExm.all({ en_id: privid(req.params.en_id) });
    res.status(200).json(r);
});

std.get('/att/:en_id', (req, res) => {
    const r = getAtt.all({ en_id: privid(req.params.en_id) });
    res.status(200).json(r);
});

std.get('/pay/:en_id', (req, res) => {
    const r = getPay.all({ en_id: privid(req.params.en_id) });
    res.status(200).json(r);
});

// SQL statements

const getProf = db.prepare<{ s_id: number }, { name: string; phone: string }>(
    'select name, phone from s where id = :s_id'
);

const getEnroll = db.prepare<
    { s_id: number },
    { i_id: number; i_name: string; c_id: number; c_name: string }
>(
    `select i.id as i_id, i.name as i_name, c.id as c_id, c.name as c_name
    from en join c on(en.c_fk = c.id)
    join i on (i.id = c.i_fk)
    where en.s_fk = :s_id
    order by i.id`
);

const getExm = db.prepare<
    { en_id: number },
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
    where x2.en_fk = :en_id`
);

const getAtt = db.prepare<
    { en_id: number },
    { date: string; status: 'absent' | 'present' }
>(
    `select a.date, a2.status
    from a2 join a
    on (a2.a_fk = a.id)
    where a2.en_fk = :en_id`
);

const getPay = db.prepare<
    { en_id: number },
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
    where p2.en_fk = :en_id`
);
