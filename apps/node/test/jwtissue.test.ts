import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.ts';
import { getPublicID } from '../src/helpers/idConvert.ts';

describe('JWT issue at routers/jwtissue.ts', () => {
    it('full cookie->bearer->call', async () => {
        const agent = request.agent(app);
        const r1 = await agent.post('/api/jwtissue/cookie').send({
            type: 'student',
            publicID: getPublicID(1),
            password: 'pass1',
        });
        expect(r1.status).toBe(201);
        expect(r1.headers['set-cookie']).toBeDefined();

        const r2 = await agent.post('/api/jwtissue/bearer');
        expect(r2.status).toBe(201);

        const token = 'bearer ' + r2.body;
        const r3 = await agent
            .get('/api/std/prof/' + getPublicID(1))
            .set('authorization', token);
        expect(r3.status).toBe(200);
    });
    it('wrong password in /cookie', async () => {
        const r = await request(app)
            .post('/api/jwtissue/cookie')
            .send({
                type: 'student',
                publicID: getPublicID(1),
                password: 'wrong-password-here',
            });
        expect(r.status).toBe(401);
    });
    it('non-existing publicID in /cookie', async () => {
        const r = await request(app)
            .post('/api/jwtissue/cookie')
            .send({
                type: 'student',
                publicID: getPublicID(123456),
                password: 'random-password',
            });
        expect(r.status).toBe(401);
    });
    it('body malformed in /cookie', async () => {
        const r = await request(app)
            .post('/api/jwtissue/cookie')
            .send({
                type: 'student',
                randomId: getPublicID(123456),
                randomPass: 'random-password',
            });
        expect(r.status).toBe(400);
    });
    it('Missing cookie in /bearer', async () => {
        const r = await request(app).post('/api/jwtissue/bearer');
        expect(r.status).toBe(401);
    });
    it('Malformed cookie in /bearer', async () => {
        const r = await request(app)
            .post('/api/jwtissue/bearer')
            .set('Cookie', ['token=abc123']);
        expect(r.status).toBe(401);
    });
    it('Login as institiute in /cookie', async () => {
        const r = await request(app)
            .post('/api/jwtissue/cookie')
            .send({
                type: 'institute',
                publicID: getPublicID(1),
                password: 'pass1',
            });
        expect(r.status).toBe(201);
    });
});
