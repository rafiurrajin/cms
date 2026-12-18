if (process.env.jwtkey === undefined)
    throw new InternalServerError(undefined, 'JWT key missing');
const jwtkey = process.env.jwtkey;
import jwt from 'jsonwebtoken';
import { InternalServerError } from '../errors/error.ts';
export const jwtSign = (payload: object, options?: jwt.SignOptions) =>
    jwt.sign(payload, jwtkey, options);
export const jwtVerifyandDecode = (token: string) => jwt.verify(token, jwtkey);
