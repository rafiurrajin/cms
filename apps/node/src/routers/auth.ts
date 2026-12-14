import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';
// import env from "../helpers/getenv";

// const Auth = (req: Request, res: Response, next: NextFunction) => {
//     const h = req.headers['authorization'];
//     if(!h) {
//         res.status(401).json("No token dummy")
//         return
//     }
//     const t = h.split(' ')[1];
//     try{
//         (req as any).jwt = jwt.verify(t, env.jwtkey);
//         next()
//     } catch{
//         res.status(401).json("Fake token dummy")
//     }
// }

const FakeAuth = (req: Request, _res: Response, next: NextFunction) => {
    (req as any).jwt = {
        role: 'std',
        id: 'd2e4be',
    };
    next();
};

export { FakeAuth as Auth };
