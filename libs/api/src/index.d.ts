import type * as T from './primitive';

declare namespace API {
    namespace get {
        type batch = {
            path: { inst_id: number };
            req: never;
            res: Omit<T.batch, 'inst_fk'>[];
        };
        type std = {
            path: { batchid: number };
            req: never;
            res: Omit<T.std[], 'pass'>;
        };
        type exm = {
            path: { batchid: number };
            req: never;
            res: T.exm[];
        };
        type att = {
            path: { batchid: number };
            req: never;
            res: T.att[];
        };
        type pay = {
            path: { batchid: number };
            req: never;
            res: T.pay[];
        };
        type exm2 = {
            path: { exmid: number };
            req: never;
            res: T.exm2[];
        };
        type att2 = {
            path: { attid: number };
            req: never;
            res: T.att2[];
        };
        type pay2 = {
            path: { payid: number };
            req: never;
            res: T.pay2[];
        };
    }
}
