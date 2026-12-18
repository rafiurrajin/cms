import argon2 from 'argon2';
export const passwordVerify = async (password: string, phash: string) =>
    await argon2.verify(phash, password);
export const passwordHash = async (password: string) =>
    await argon2.hash(password);
