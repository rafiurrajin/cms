import express from 'express';
import type { Request, Response, NextFunction } from 'express';
const app = express();
// import { admin } from "./routers/inst";
import { test } from './test';
import { std } from './std';
import { Auth } from './auth';

app.use(express.json());
app.use('/api/test', test);
// app.use('/api/admin',admin);
app.use('/api/std', [Auth, std]);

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
