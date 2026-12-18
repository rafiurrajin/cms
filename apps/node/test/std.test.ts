import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.ts';
import { getPublicID } from '../src/helpers/idConvert.ts';
import { jwtSign } from '../src/helpers/jwtConvert.ts';

describe('/std', () => {
    const token =
        'bearer ' +
        jwtSign(
            { type: 'student', s_id: getPublicID(1) },
            {
                expiresIn: '20min',
            }
        );
    it('GET std-prof', async () => {
        const r = await request(app)
            .get('/api/std/prof/' + getPublicID(1))
            .set('authorization', token);
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual({
            name: 'mahfuz',
            phone: '421',
        });
    });
    it('GET std-enroll', async () => {
        const r = await request(app)
            .get('/api/std/enrolls/' + getPublicID(1))
            .set('authorization', token);
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual([
            {
                i_name: 'eusc',
                c_list: [
                    { en_id: getPublicID(1), c_name: 'c1' },
                    { en_id: getPublicID(5), c_name: 'c2' },
                ],
            },
        ]);
    });
    it('GET std-exm', async () => {
        const r = await request(app)
            .get('/api/std/exm/' + getPublicID(1))
            .set('authorization', token);
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual([
            {
                name: 'phy1',
                date: '22/02/27',
                total: 100,
                obtain: 70,
                status: 'present',
            },
        ]);
    });
    it('GET std-att', async () => {
        const r = await request(app)
            .get('/api/std/att/' + getPublicID(1))
            .set('authorization', token);
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual([
            {
                date: '22/01/27',
                status: 'present',
            },
        ]);
    });
    it('GET std-pay', async () => {
        const r = await request(app)
            .get('/api/std/pay/' + getPublicID(1))
            .set('authorization', token);
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual([
            {
                amount: 3000,
                end_date: '22/10/26',
                name: 'oct',
                start_date: '02/10/26',
                status: 'unpaid',
            },
        ]);
    });
});
