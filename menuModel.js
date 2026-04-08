import {  run, get,all } from '../config/db.js';

export const getAllMenuItems = async () => {
    const sql = 'SELECT * FROM menu';
    return await all(sql);
};

export const addMenuItem = async (name, category, price, image) => {
    const sql = 'INSERT INTO menu (name, category, price, image) VALUES (?, ?, ?, ?)';
    return await run(sql, [name, category, price, image]);
};

export const findMenuItemById = async (id) => {
    const sql = 'SELECT * FROM menu WHERE id = ?';
    return await get(sql, [id]);
};
