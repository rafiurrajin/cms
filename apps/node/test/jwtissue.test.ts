import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.ts';
import { pubid } from '../src/helpers/id_convert.ts';

describe('JWT issue at routers/jwtissue.ts', () => {
    it('full cookie->bearer->call', async () => {
        const agent = request.agent(app);
        const r1 = await agent
            .post('/api/jwtissue/cookie')
            .send({ type: 'student', id: pubid(1), pass: 'pass1' });
        expect(r1.status).toBe(201);
        expect(r1.body).toBe('set');
        expect(r1.headers['set-cookie']).toBeDefined();

        const r2 = await agent.post('/api/jwtissue/bearer');
        expect(r2.status).toBe(201);
        expect(r2.body).toBeTypeOf('string');

        const token = 'bearer ' + r2.body;
        const r3 = await agent
            .get('/api/std/prof/' + pubid(1))
            .set('authorization', token);
        expect(r3.status).toBe(200);
    });
    it('wrong password in /cookie', async () => {
        const r = await request(app)
            .post('/api/jwtissue/cookie')
            .send({
                type: 'student',
                id: pubid(1),
                pass: 'wrong-password-here',
            });
        expect(r.status).toBe(400);
        expect(r.body).toBe('ID and password dont match');
    });
    it('non-existing id in /cookie', async () => {
        const r = await request(app)
            .post('/api/jwtissue/cookie')
            .send({
                type: 'student',
                id: pubid(123456),
                pass: 'random-password',
            });
        expect(r.status).toBe(400);
        expect(r.body).toBe('ID and password dont match');
    });
    it('body malformed in /cookie', async () => {
        const r = await request(app)
            .post('/api/jwtissue/cookie')
            .send({
                type: 'student',
                randomId: pubid(123456),
                randomPass: 'random-password',
            });
        expect(r.status).toBe(400);
        expect(r.body).toBe('Values are malformed');
    });
    it('Missing cookie in /bearer', async () => {
        const r = await request(app).post('/api/jwtissue/bearer');
        expect(r.status).toBe(400);
        expect(r.body).toBe('No cookie');
    });
    it('Malformed cookie in /bearer', async () => {
        const r = await request(app)
            .post('/api/jwtissue/bearer')
            .set('Cookie', ['token=abc123']);
        expect(r.status).toBe(400);
        expect(r.body).toBe('New/Correct cookie needed');
    });
    it('Login as institiute in /cookie', async () => {
        const r = await request(app)
            .post('/api/jwtissue/cookie')
            .send({
                type: 'institute',
                id: pubid(1),
                pass: 'pass1',
            });
        expect(r.status).toBe(201);
        expect(r.body).toBe('set');
    });
});
