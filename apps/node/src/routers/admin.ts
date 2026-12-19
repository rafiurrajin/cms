import { type Response, Router } from 'express';
import { getPrivateID } from '../helpers/idConvert.ts';
import {
    deleteCourse,
    getCourses,
    postCourse,
    putCourses,
} from '../sql/admin.sql.ts';
import { BadRequestError, ForbiddenError } from '../errors/error.ts';
import type { who } from '../types/jwt_token_who.d.ts';

export const admin = Router();

admin.all('/:any/:i_id', (req, _res: Response<any, who>, next) => {
    // const user = res.locals;
    if (!getPrivateID(req.params.i_id)) return next(new ForbiddenError());
    next();
});

admin.get('/courses/:i_id', (req, res) => {
    const r = getCourses.all({
        i_id: getPrivateID(req.params.i_id) as number,
    });
    res.status(200).json(r);
});

admin.post('/courses', (req, res, next) => {
    const data = req.body as { i_fk: string; c_name: string };
    if (!data || !data.c_name) return next(new BadRequestError());
    const i_private_id = getPrivateID(data.i_fk);
    if (!i_private_id) return next(new ForbiddenError());

    const r = postCourse.run({
        i_id: i_private_id,
        c_name: data.c_name,
    });
    res.status(201).json(r.lastInsertRowid);
});

admin.put('/courses/:i_id', (req, res, next) => {
    const data = req.body as { c_id: string; c_name: string }[];
    if (!data) return next(new BadRequestError());
    let verifiedData: { c_private_id: number; c_name: string }[] = [];
    for (const x of data) {
        const x_c_private_id = getPrivateID(x.c_id);
        // Throw at single mistake!
        if (!x.c_id || !x.c_name || !x_c_private_id)
            return next(new BadRequestError());
        verifiedData.push({ c_private_id: x_c_private_id, c_name: x.c_name });
    }
    putCourses(verifiedData, getPrivateID(req.params.i_id) as number);
    res.status(200).json('set');
});

admin.delete('/courses/:i_id/:c_id', (req, res, next) => {
    const c_private_id = getPrivateID(req.params.c_id);
    if (!c_private_id) return next(new ForbiddenError());
    let r = deleteCourse.run({
        i_fk: getPrivateID(req.params.i_id) as number,
        c_id: c_private_id,
    });
    res.status(200).json(r.changes === 0 ? 'Nothing' : 'Deleted');
});
