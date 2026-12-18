import { Router } from 'express';
import type { CookieOptions } from 'express';

import { getInstitute, getStudent } from '../sql/jwtissue.sql.ts';
import { getPrivateID } from '../helpers/idConvert.ts';
import type { who } from '../types/jwt_token_who.d.ts';
import { jwtSign, jwtVerifyandDecode } from '../helpers/jwtConvert.ts';
import { passwordVerify } from '../helpers/argonHash.ts';
import { BadRequestError, UnauthorizedError } from '../errors/error.ts';
export const jwtissue = Router();

const cookieStruct: CookieOptions = {
    maxAge: 1000 * 86400 * 30,
    httpOnly: true,
    path: '/api/jwtissue/bearer',
};

jwtissue.post('/cookie', async (req, res, next) => {
    const user = req.body as {
        type: 'student' | 'institute';
        publicID: string;
        password: string;
    };
    if (!['student', 'institute'].includes(user.type))
        return next(new BadRequestError());
    if (
        !user.publicID ||
        !user.password ||
        !user.type ||
        user.publicID.length !== 6
    )
        return next(new BadRequestError());
    const privateID = getPrivateID(user.publicID);
    if (privateID === null) return next(new UnauthorizedError());
    let r = null;
    if (user.type === 'student') r = getStudent.get({ s_id: privateID });
    if (user.type === 'institute') r = getInstitute.get({ i_id: privateID });
    if (!r) throw new UnauthorizedError();
    if (!(await passwordVerify(user.password, r.phash)))
        return next(new UnauthorizedError());
    let payload: who =
        user.type === 'student'
            ? { type: 'student', s_id: user.publicID }
            : { type: 'institute', i_id: user.publicID };

    const token = jwtSign(payload, { expiresIn: '30d' });
    res.cookie('loggedin', token, cookieStruct);
    res.status(201).json('set');
});

jwtissue.post('/bearer', (req, res, next) => {
    const cookies = req.headers.cookie;
    if (!cookies) return next(new UnauthorizedError('Cookie missing'));
    const token = cookies.split('=')[1];
    let decoded: object;
    try {
        decoded = jwtVerifyandDecode(token) as object;
    } catch (err) {
        return next(new UnauthorizedError('Cookie incorrect or expired'));
    }

    const { exp, iat, ...payload } = Object(decoded);
    const bearer = jwtSign(payload, { expiresIn: '20min' });
    res.status(201).json(bearer);
});
