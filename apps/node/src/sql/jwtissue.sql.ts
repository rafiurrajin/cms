import db from '../database/db.ts';

export const getStudent = db.prepare<
    { s_id: number },
    { name: string; phone: string; phash: string }
>(`
    select name,phone,phash from s where id = :s_id
`);

export const getInstitute = db.prepare<
    { i_id: number },
    { name: string; phash: string }
>(`
    select name,phash from i where id = :i_id
`);
