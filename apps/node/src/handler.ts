import type { Response, Request, RequestHandler } from 'express';

import type {API} from '@cms/api'

import * as DB from './stmt'

const cheapExit = (err : any, res:Response) => {
    console.error("Cheap exiting on:\n%s",err);
    res.status(500);
    res.json("Failing with cheap exit");
}

type RH<T extends {path: any, req: any, res: any}> = 
RequestHandler<T['path'], T['res'], T['req']>;

export const get_inst : 
RH<API.get.batch> =
(req, res) => {
    try{
        const r = DB.get_batch.all(req.params)
        res.status(200);
        res.json(r);
    } catch(err) { cheapExit(err,res) }
}

