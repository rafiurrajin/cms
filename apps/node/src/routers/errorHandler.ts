import { Router } from 'express';
import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/error.ts';
export const errorHandler = Router();

errorHandler.use((_req, res, next) => next(res.locals as any));

errorHandler.use(
    (err: unknown, _req: Request, res: Response, next: NextFunction) => {
        if (res.headersSent) return next(err);
        if (!(err instanceof AppError)) {
            console.warn("Alarming!!\nWhy didn't we catch it?");
            console.error(err);
            return res.status(500).json('Internal Error. Sorry');
        }
        return res.status(err.statusCode).json(err.message);
    }
);
