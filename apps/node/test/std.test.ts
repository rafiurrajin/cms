import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.ts';
import { pubid } from '../src/helpers/id_convert.ts';

describe('/std', () => {
    it('404', async () => {
        const r = await request(app).get('/api');
        expect(r.statusCode).toBe(404);
    });
    it('GET std-prof', async () => {
        const r = await request(app).get('/api/std/prof/d2e4be');
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual({
            name: 'mahfuz',
            phone: '421',
        });
    });
    it('GET std-enroll', async () => {
        const r = await request(app).get('/api/std/enrolls/d2e4be');
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual([
            {
                i_name: 'eusc',
                c_list: [
                    { c_id: pubid(1), c_name: 'c1' },
                    { c_id: pubid(2), c_name: 'c2' },
                ],
            },
        ]);
    });
    it('GET std-exm', async () => {
        const r = await request(app).get('/api/std/exm/d2e4be');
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
        const r = await request(app).get('/api/std/att/d2e4be');
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual([
            {
                date: '22/01/27',
                status: 'present',
            },
        ]);
    });
    it('GET std-pay', async () => {
        const r = await request(app).get('/api/std/pay/d2e4be');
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
