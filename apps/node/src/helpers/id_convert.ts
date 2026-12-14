if (process.env.xorkey === undefined) throw new Error('No xorkey');
if (process.env.multkey === undefined) throw new Error('No multkey');
if (process.env.multinvkey === undefined) throw new Error('No multinvkey');

const xorkey = Number(process.env.xorkey);
const multkey = Number(process.env.multkey);
const multinvkey = Number(process.env.multinvkey);

// Obsfucation
export const pubid = (privid: number) =>
    (((privid * multkey) % (1 << 24)) ^ xorkey).toString(16).padStart(6, '0');

export const privid = (pubid: string) =>
    ((parseInt(pubid, 16) ^ xorkey) * multinvkey) % (1 << 24);
