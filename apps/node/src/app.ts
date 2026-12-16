import express from 'express';
import type { Request, Response, NextFunction } from 'express';
const app = express();
import { std } from './routers/std';
import { verify } from './routers/verify';
import { jwtissue } from './routers/jwtissue';

app.use(express.json());
app.use(verify);
app.use('/api/jwtissue', jwtissue);
app.use('/api/std', std);

// The not found handler
app.use((_req: Request, res: Response) => {
    res.status(404).json('Nothing found');
});

// The internal error that COULDN'T be handled; final error handler
app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) return next(err);
    console.error(err);
    res.status(500).json(
        'There was an error in the server that could not be handled...'
    );
});

export default app;
