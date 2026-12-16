import { loadEnvFile } from 'process';
loadEnvFile();

if (process.env.xorkey === undefined) throw new Error('No xorkey');
if (process.env.multkey === undefined) throw new Error('No multkey');
if (process.env.multinvkey === undefined) throw new Error('No multinvkey');
if (process.env.jwtkey === undefined) throw new Error('No jwtkey');
if (process.env.dbname === undefined) throw new Error('No dbname');

export const xorkey = Number(process.env.xorkey);
export const multkey = Number(process.env.multkey);
export const multinvkey = Number(process.env.multinvkey);
export const jwtkey = process.env.jwtkey;
export const dbname = process.env.dbname;
