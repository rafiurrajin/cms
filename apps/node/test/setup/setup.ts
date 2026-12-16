import db from '../../src/database/db.ts';

export default async function () {
    await import('./filldb.ts');
    return async () => await db.close();
}
