import { jwtkey } from './getenv.ts';
import jwt from 'jsonwebtoken';
export const jwtSign = (payload: object, options?: jwt.SignOptions) =>
    jwt.sign(payload, jwtkey, options);
export const jwtVerifyandDecode = (token: string) => jwt.verify(token, jwtkey);
