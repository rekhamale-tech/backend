import { getAllMenuItems, addMenuItem } from '../models/menuModel.js';

export const getMenu = async (req, res) => {
    try {
        const menu = await getAllMenuItems();
        res.json(menu);
    } catch (error) {
        console.error('Fetch menu error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const createMenuItem = async (req, res) => {
    const { name, category, price, image } = req.body;

    if (!name || !category || !price || !image) {
        return res.status(400).json({ message: 'Please provide all fields' });
    }

    try {
        const { id } = await addMenuItem(name, category, price, image);
        res.status(201).json({ id, name, category, price, image });
    } catch (error) {
        console.error('Add menu item error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
