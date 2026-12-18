import { Router } from 'express';
import type { Response } from 'express';
import type { who } from '../types/jwt_token_who.d.ts';
import { jwtVerifyandDecode } from '../helpers/jwtConvert.ts';
import { UnauthorizedError } from '../errors/error.ts';

export const verify = Router();

verify.use('/', (req, res: Response<any, who>, next) => {
    if (req.path.startsWith('/api/jwtissue')) return next();
    const t = req.headers['authorization']?.split(' ')[1] ?? '';
    try {
        const payload = jwtVerifyandDecode(t);
        res.locals = payload as who;
        return next();
    } catch (err) {
        return next(new UnauthorizedError());
    }
});
