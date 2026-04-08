import { run, get, all } from '../config/db.js';


export const createOrder = async (userId, total) => {
    const sql = `
        INSERT INTO orders (user_id, total)
        VALUES (?, ?)
    `;

    const result = await run(sql, [userId, total]);

    console.log("CREATE ORDER RAW RESULT:", result);

    return result;
};



export const addOrderItem = async (orderId, menuId, quantity) => {
    const sql = 'INSERT INTO order_items (order_id, menu_id, quantity) VALUES (?, ?, ?)';
    return await run(sql, [orderId, menuId, quantity]);
};

export const getUserOrders = async (userId) => {
    const sql = `
        SELECT 
            o.id,
            o.total,
            o.created_at,
            GROUP_CONCAT(CONCAT(m.name, ' (x', oi.quantity, ')')) AS items
        FROM orders o
        JOIN order_items oi ON o.id = oi.order_id
        JOIN menu m ON oi.menu_id = m.id
        WHERE o.user_id = ?
        GROUP BY o.id
        ORDER BY o.created_at DESC
    `;

    return await all(sql, [userId]);
};
