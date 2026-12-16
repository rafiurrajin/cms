import db from '../database/db';

export const getStudent = db.prepare<
    { s_id: number },
    { name: string; phone: string; phash: string }
>(`
    select name,phone,phash from s where id = :s_id
`);
