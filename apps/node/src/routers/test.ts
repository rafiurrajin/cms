import { Router } from 'express';
import db from '../database/db';
import jwt from 'jsonwebtoken';
import env from '../helpers/getenv';
export const test = Router();

// This is for testing purposes only, no place in production
/* It contains following cases
/inst -> ls inst 
/std -> ls std
/
*/

test.get('/inst', (_req, res) => {
    const r = db.prepare('select pubid(id) as id, name, pass from inst').all();
    res.status(201).json(r);
});

test.get('/std', (_req, res) => {
    const r = db.prepare('select pubid(id) as id, name, pass from std').all();
    res.status(201).json(r);
});

test.get('/stdkey', (_req, res) => {
    res.status(200).json(
        jwt.sign({ a: 22, b: 25 }, env.jwtkey, { expiresIn: '1h' })
    );
});
