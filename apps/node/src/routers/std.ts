import { Router } from 'express';
import type { Response } from 'express';
import { getPrivateID, getPublicID } from '../helpers/idConvert.ts';
import { getProf, getEnroll, getAtt, getExm, getPay } from '../sql/std.sql.ts';
import type { who } from '../types/jwt_token_who.d.ts';
import { ForbiddenError, UnauthorizedError } from '../errors/error.ts';
export const std = Router();

/* We check :s_id validity at top and downwards we just trust it */
std.all('/:any/:s_id', (req, res: Response<any, who>, next) => {
    const user = res.locals;
    if (user.type === 'student' && user.s_id !== req.params.s_id)
        return next(new ForbiddenError());
    if (!getPrivateID(req.params.s_id)) return next(new UnauthorizedError());
    next();
});

std.get('/prof/:s_id', (req, res) => {
    const r = getProf.get({ s_id: getPrivateID(req.params.s_id) as number });
    res.status(200).json(r);
});

std.get('/enrolls/:s_id', (req, res) => {
    const r = getEnroll.all({ s_id: getPrivateID(req.params.s_id) as number });
    const ret: {
        i_name: string;
        c_list: { en_id: string; c_name: string }[];
    }[] = [];
    for (const x of r) {
        const last = ret[ret.length - 1];
        if (!last || last.i_name !== x.i_name)
            ret.push({ i_name: x.i_name, c_list: [] });
        ret[ret.length - 1].c_list.push({
            en_id: getPublicID(x.en_id),
            c_name: x.c_name,
        });
    }
    res.status(200).json(ret);
});

std.get('/exm/:en_id', (req, res) => {
    const r = getExm.all({ en_id: getPrivateID(req.params.en_id) as number });
    res.status(200).json(r);
});

std.get('/att/:en_id', (req, res) => {
    const r = getAtt.all({ en_id: getPrivateID(req.params.en_id) as number });
    res.status(200).json(r);
});

std.get('/pay/:en_id', (req, res) => {
    const r = getPay.all({ en_id: getPrivateID(req.params.en_id) as number });
    res.status(200).json(r);
});
