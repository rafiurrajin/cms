import { loadEnvFile } from 'process';
loadEnvFile();

if (process.env.jwtkey === undefined) throw new Error('No jwtkey');
if (process.env.dbname === undefined) throw new Error('No dbname');

export const jwtkey = process.env.jwtkey;
export const dbname = process.env.dbname;
