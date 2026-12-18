import db from '../database/db.ts';

export const getProf = db.prepare<
    { s_id: number },
    { name: string; phone: string }
>('select name, phone from s where id = :s_id');

export const getEnroll = db.prepare<
    { s_id: number },
    {
        en_id: number;
        i_name: string;
        c_name: string;
    }
>(
    `select en.id as en_id, i.id as i_id, i.name as i_name, c.id as c_id, c.name as c_name
    from en join c on(en.c_fk = c.id)
    join i on (i.id = c.i_fk)
    where en.s_fk = :s_id
    order by i.id`
);

export const getExm = db.prepare<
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

export const getAtt = db.prepare<
    { en_id: number },
    { date: string; status: 'absent' | 'present' }
>(
    `select a.date, a2.status
    from a2 join a
    on (a2.a_fk = a.id)
    where a2.en_fk = :en_id`
);

export const getPay = db.prepare<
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
