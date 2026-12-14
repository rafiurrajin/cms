import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/routers/app.ts';

describe('/std', () => {
    it('404', async () => {
        const r = await request(app).get('/api');
        expect(r.statusCode).toBe(404);
    });
    it('GET std-prof', async () => {
        const r = await request(app).get('/api/std/prof/d2e4be');
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual({
            id: 'd2e4be',
            name: 'mahfuz',
            phone: '421',
        });
    });
    it('GET std-enroll', async () => {
        const r = await request(app).get('/api/std/enrolls/d2e4be');
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual([
            {
                instid: 'd2e4be',
                instname: 'eusc',
                batchid: 'd2e4be',
                batchname: 'c1',
            },
            {
                batchid: 'cced6f',
                batchname: 'c2',
                instid: 'd2e4be',
                instname: 'eusc',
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
