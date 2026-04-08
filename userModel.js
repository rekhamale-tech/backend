import { run, get } from '../config/db.js';
import bcrypt from 'bcryptjs';

export const createUser = async (name, email, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    return await run(sql, [name, email, hashedPassword]);
};

export const findUserByEmail = async (email) => {
    const sql = 'SELECT * FROM users WHERE email = ?';
    return await get(sql, [email]);
};

export const findUserById = async (id) => {
    const sql = 'SELECT id, name, email FROM users WHERE id = ?';
    return await get(sql, [id]);
};
