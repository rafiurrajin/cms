import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.ts';
import { getPublicID } from '../src/helpers/idConvert.ts';
import { jwtSign } from '../src/helpers/jwtConvert.ts';

describe('/admin', () => {
    const token =
        'bearer ' + jwtSign({ type: 'institute', i_id: getPublicID(1) });
    it('get /courses', async () => {
        const r = await request(app)
            .get('/api/admin/courses/' + getPublicID(1))
            .set('authorization', token);
        expect(r.statusCode).toBe(200);
        expect(r.body).toEqual([
            {
                id: 1,
                name: 'c1',
            },
        ]);
    });
    it('post /courses', async () => {
        const r = await request(app)
            .post('/api/admin/courses')
            .set('authorization', token)
            .send({ i_fk: getPublicID(1), c_name: 'c10' });
        expect(r.statusCode).toBe(201);
        expect(r.body).toBeTypeOf('number');
    });
    it('post /courses with missing course name', async () => {
        const r = await request(app)
            .post('/api/admin/courses')
            .set('authorization', token)
            .send({ i_fk: getPublicID(1) });
        expect(r.statusCode).toBe(400);
    });
    it('put /courses/', async () => {
        const r = await request(app)
            .put('/api/admin/courses/' + getPublicID(1))
            .set('authorization', token)
            .send([
                { c_id: getPublicID(1), c_name: 'pagol' },
                { c_id: getPublicID(5), c_name: 'sagol' },
            ]);
        expect(r.statusCode).toBe(200);
    });
    it('put /courses/', async () => {
        const r = await request(app)
            .delete(
                '/api/admin/courses/' + getPublicID(1) + '/' + getPublicID(1)
            )
            .set('authorization', token);
        expect(r.statusCode).toBe(200);
    });
});
