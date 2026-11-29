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

export const _test_inst = 
(req:any, res:any) => {
    try{
        const r = DB._test_inst.all();
        res.status(200);
        res.json(r);
    } catch(err) { cheapExit(err,res) }
}

export const get_batch : 
RH<API.get.batch> =
(req, res) => {
    try{
        const r = DB.get_batch.all(req.params)
        res.status(200);
        res.json(r);
    } catch(err) { cheapExit(err,res) }
}

export const get_std : 
RH<API.get.std> =
(req, res) => {
    try{
        const r = DB.get_std.all(req.params)
        res.status(200);
        res.json(r);
    } catch(err) { cheapExit(err,res) }
}

export const get_exm : 
RH<API.get.exm> =
(req, res) => {
    try{
        const r = DB.get_exm.all(req.params)
        res.status(200);
        res.json(r);
    } catch(err) { cheapExit(err,res) }
}

export const get_att : 
RH<API.get.att> =
(req, res) => {
    try{
        const r = DB.get_att.all(req.params)
        res.status(200);
        res.json(r);
    } catch(err) { cheapExit(err,res) }
}

export const get_pay : 
RH<API.get.pay> =
(req, res) => {
    try{
        const r = DB.get_pay.all(req.params)
        res.status(200);
        res.json(r);
    } catch(err) { cheapExit(err,res) }
}

export const get_exm2 : 
RH<API.get.exm2> =
(req, res) => {
    try{
        const r = DB.get_exm2.all(req.params)
        res.status(200);
        res.json(r);
    } catch(err) { cheapExit(err,res) }
}

export const get_att2 : 
RH<API.get.att2> =
(req, res) => {
    try{
        const r = DB.get_att2.all(req.params)
        res.status(200);
        res.json(r);
    } catch(err) { cheapExit(err,res) }
}

export const get_pay2 : 
RH<API.get.pay2> =
(req, res) => {
    try{
        const r = DB.get_pay2.all(req.params)
        res.status(200);
        res.json(r);
    } catch(err) { cheapExit(err,res) }
}

