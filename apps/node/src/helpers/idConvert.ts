import { multinvkey, multkey, xorkey } from './getenv.ts';

// Obsfucation
export const getPublicID = (privateID: number) =>
    (((privateID * multkey) % (1 << 24)) ^ xorkey)
        .toString(16)
        .padStart(6, '0');

export const getPrivateID = (publicID: string) =>
    ((parseInt(publicID, 16) ^ xorkey) * multinvkey) % (1 << 24);
