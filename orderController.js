import { createOrder, addOrderItem, getUserOrders } from '../models/orderModel.js';
export const placeOrder = async (req, res) => {
    const { items, total } = req.body;

    const userId = req.user.id || req.user.userId;

    if (!items || items.length === 0 || !total) {
        return res.status(400).json({ message: 'No items in order' });
    }

    try {
        const result = await createOrder(userId, total);

        console.log("🔥 CREATE ORDER RESULT:", result);

        const orderId = result.id; // ✅ FIX HERE

        if (!orderId) {
            throw new Error("Order creation failed - no ID returned");
        }

        for (const item of items) {
            await addOrderItem(
                orderId,
                item.id || item.menuId,
                item.quantity || item.qty
            );
        }

        res.status(201).json({
            message: 'Order placed successfully',
            orderId
        });

    } catch (error) {
        console.error("🔥 PLACE ORDER ERROR:", error);
        return res.status(500).json({
            message: error.message
        });
    }
};


export const getMyOrders = async (req, res) => {
    const userId = req.user.id;

    try {
        const orders = await getUserOrders(userId);
        res.json(orders);
    } 
    catch (error) {
    console.error("🔥 GET ORDERS ERROR:", error);
    return res.status(500).json({
        message: error.message,
        stack: error.stack
    });
}

};
