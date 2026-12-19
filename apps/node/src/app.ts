import express from 'express';
import type { Request, Response, NextFunction } from 'express';
const app = express();
import { std } from './routers/std.ts';
import { verify } from './routers/verify.ts';
import { jwtissue } from './routers/jwtissue.ts';
import { errorHandler } from './routers/errorHandler.ts';
import { NotFoundError } from './errors/error.ts';
import { admin } from './routers/admin.ts';

// verify skips /api/jwtissue internally
app.use([express.json(), verify]);
app.use('/api/jwtissue', jwtissue);
app.use('/api/std', std);
app.use('/api/admin', admin);

app.use((_req, _res, next) => next(new NotFoundError()));

/* Delibate choice:
Catching the error and forcefully entering errorHandler router 
as if no error happened then rethrowing inside 
Reason: router ALWAYS counted as reqHandler NOT errHandler, 
so next call is always skipped. this is a DIY fix
Caution: res.locals SHOULD not be read by errorHandler router so its empty
thus we overwrite*/
app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
    res.locals = err;
    return next();
});
app.use(errorHandler);

export default app;
