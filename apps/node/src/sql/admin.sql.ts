import db from '../database/db.ts';

export const getCourses = db.prepare<
    { i_id: number },
    { c_id: number; c_name: string }
>(`
    select id, name from c where id = :i_id    
`);

export const postCourse = db.prepare<{ i_id: number; c_name: string }, never>(`
    insert into c(i_fk, name) values(:i_id, :c_name)
`);

const putCourseSingle = db.prepare<
    { i_fk: number; c_id: number; c_name: string },
    never
>(`
    update c set name = :c_name where i_fk = :i_fk and id = :c_id
`);

export const putCourses = db.transaction((data, i_fk: number) => {
    for (const x of data)
        putCourseSingle.run({
            i_fk: i_fk,
            c_id: x.c_private_id,
            c_name: x.c_name,
        });
});

export const deleteCourse = db.prepare<{ i_fk: number; c_id: number }, never>(`
    delete from c where i_fk = :i_fk and id = :c_id
`);
