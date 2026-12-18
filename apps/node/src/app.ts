import express from 'express';
import type { Request, Response, NextFunction } from 'express';
const app = express();
import { std } from './routers/std.ts';
import { verify } from './routers/verify.ts';
import { jwtissue } from './routers/jwtissue.ts';
import { errorHandler } from './routers/errorHandler.ts';

app.use(express.json());
app.use(verify);
app.use('/api/jwtissue', jwtissue);
app.use('/api/std', std);

// The not found handler
app.use((_req: Request, res: Response) => {
    res.status(404).json('Nothing found');
});

app.use(errorHandler);

export default app;
