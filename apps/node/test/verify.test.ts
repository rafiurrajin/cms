import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.ts';

describe('JWT verifcation at routers/verify.ts', () => {
    it('fake jwt token should reject 401', async () => {
        const r = await request(app)
            .get('/api/anything')
            .set('Authorization', 'Bearer abc123');
        expect(r.statusCode).toBe(401);
    });
});
