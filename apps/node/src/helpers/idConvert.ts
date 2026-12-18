import { InternalServerError } from '../errors/error.ts';

if (process.env.xorkey === undefined)
    throw new InternalServerError(undefined, 'xorkey missing');
if (process.env.multkey === undefined)
    throw new InternalServerError(undefined, 'multkey missing');
if (process.env.multinvkey === undefined)
    throw new InternalServerError(undefined, 'multinvkey missing');

export const xorkey = Number(process.env.xorkey);
export const multkey = Number(process.env.multkey);
export const multinvkey = Number(process.env.multinvkey);

// Obsfucation

const mod = 2 ** 24;
if ((multkey * multinvkey) % mod !== 1)
    throw new InternalServerError(
        undefined,
        'multkey and multinvkey are not inverses'
    );
export const getPublicID = (privateID: number) =>
    (((privateID * multkey) % mod) ^ xorkey).toString(16).padStart(6, '0');

export const getPrivateID = (publicID: string) => {
    const possiblePrivateKey = parseInt(publicID, 16);
    if (isNaN(possiblePrivateKey)) return null;
    return ((possiblePrivateKey ^ xorkey) * multinvkey) % mod;
};
