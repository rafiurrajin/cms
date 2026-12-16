import { Router } from 'express';
import type { Response } from 'express';
import { privid, pubid } from '../helpers/id_convert';
import { getProf, getEnroll, getAtt, getExm, getPay } from '../sql/std.sql';
import { who } from '../types/jwt_token_who';
export const std = Router();

std.all('/:any/:s_id', (req, res: Response<any, who>, next) => {
    const user = res.locals;
    if (user.type === 'anon') return next(new Error('403'));
    if (user.type === 'student' && user.s_id !== req.params.s_id)
        return next(new Error('403'));
    next();
});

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
