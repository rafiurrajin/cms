// Load the .env file which has the secrects :)
process.loadEnvFile();
if(process.env.xorkey === undefined) 
    throw new Error('No xorkey');
if(process.env.multkey === undefined)
    throw new Error('No multkey');
if(process.env.multinvkey === undefined)
    throw new Error('No multinvkey');
if(process.env.jwtkey === undefined)
    throw new Error('No jwtkey');

const env = {
    xorkey: Number(process.env.xorkey),
    multkey: Number(process.env.multkey),
    multinvkey: Number(process.env.multinvkey),
    jwtkey: process.env.jwtkey
}

export default env;