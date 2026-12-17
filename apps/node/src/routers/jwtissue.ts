import { Router } from 'express';
import type { Request, Response, NextFunction } from 'express';
import argon2 from 'argon2';
import { getInstitute, getStudent } from '../sql/jwtissue.sql';
import { privid, pubid } from '../helpers/id_convert';
import jwt from 'jsonwebtoken';
import { jwtkey } from '../helpers/getenv';
import { who } from '../types/jwt_token_who';
export const jwtissue = Router();

jwtissue.post('/cookie', async (req, res, next) => {
    const user = req.body as {
        type: 'student' | 'institute';
        id: string;
        pass: string;
    };
    if (!['student', 'institute'].includes(user.type))
        return next(new Error('Wrong type of User'));
    if (!user.id || !user.pass || !user.type || user.id.length !== 6)
        return next(new Error('Values are malformed'));
    let r = null;
    try {
        if (user.type === 'student')
            r = getStudent.get({ s_id: privid(user.id) });
        if (user.type === 'institute')
            r = getInstitute.get({ i_id: privid(user.id) });
        if (!r) throw new Error();
    } catch (err) {
        return next(
            new Error('ID and password dont match', {
                cause: 'User dont exist',
            })
        );
    }
    if (!(await argon2.verify(r.phash, user.pass)))
        return next(
            new Error('ID and password dont match', {
                cause: 'Password incorrect',
            })
        );
    let payload: who =
        user.type === 'student'
            ? { type: 'student', s_id: user.id }
            : { type: 'institute', i_id: user.id };

    const token = jwt.sign(payload, jwtkey, { expiresIn: '30d' });
    res.cookie('loggedin', token, {
        maxAge: 1000 * 86400 * 30,
        httpOnly: true,
        path: '/api/jwtissue/bearer',
    });
    res.status(201).json('set');
});

jwtissue.post('/bearer', (req, res, next) => {
    const cookies = req.headers.cookie;
    if (!cookies) return next(new Error('No cookie'));
    const token = cookies.split('=')[1];
    let decoded: jwt.JwtPayload;
    try {
        decoded = jwt.verify(token, jwtkey) as jwt.JwtPayload;
    } catch (err) {
        return next(
            new Error('New/Correct cookie needed', {
                cause: (err as Error).message,
            })
        );
    }

    const { exp, iat, ...payload } = Object(decoded);
    const bearer = jwt.sign(payload, jwtkey, { expiresIn: '20min' });
    res.status(201).json(bearer);
});

jwtissue.use(
    '/:any',
    (err: Error, _req: Request, res: Response, _next: NextFunction) => {
        res.status(400).json(err.message);
    }
);
