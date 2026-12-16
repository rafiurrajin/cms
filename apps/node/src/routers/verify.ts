import jwt from 'jsonwebtoken';
import { Router } from 'express';
import type { Response } from 'express';
import type { who } from '../types/jwt_token_who';
import { jwtkey } from '../helpers/getenv';

export const verify = Router();

verify.use('/', (req, res: Response<any, who>, next) => {
    const h = req.headers['authorization'];
    if (!h) {
        res.locals;
        res.locals = { type: 'anon' };
        return next();
    }
    const t = h.split(' ')[1];
    try {
        jwt.verify(t, jwtkey);
        res.locals = Object(jwt.decode(t));
        next();
    } catch (err) {
        res.status(401).json('Unauthorized');
    }
});
