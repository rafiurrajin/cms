import { multinvkey, multkey, xorkey } from './getenv';

// Obsfucation
export const pubid = (privid: number) =>
    (((privid * multkey) % (1 << 24)) ^ xorkey).toString(16).padStart(6, '0');

export const privid = (pubid: string) =>
    ((parseInt(pubid, 16) ^ xorkey) * multinvkey) % (1 << 24);
